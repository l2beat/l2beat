Generated with discovered.json: 0x6f57e54584aac965795dc122f453ed56acbe5b29

# Diff at Wed, 30 Dec 2026 18:37:30 GMT:

- id: 186d2488
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2573fc6de5a44765600f70641ec306d922c21ead block: 1798555660
- current timestamp: 1798655782

## Description

Refunds of withdrawals to another chain wait in single-use escrows that only their owner can empty.

## Watched changes

```diff
    contract RecoveryEscrowFactory (eth:0xF13702e9Acf36C65a69ff896738d9a6cb9155028) [zkmoney/v6/RecoveryEscrowFactory] {
    +++ description: Recovers refunds of withdrawals to another chain that Across could not complete. Each refund waits at an address derived from a salted commitment to its owner. Only the owner's signature can move it, and recovering publishes the owner's address.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      name:
+        "RecoveryEscrowFactory"
      template:
+        "zkmoney/v6/RecoveryEscrowFactory"
      sourceHashes:
+        ["0x50402a2b7514865b5221c180fa554fda261d91384abe20725b6b93a93443a1a5"]
      description:
+        "Recovers refunds of withdrawals to another chain that Across could not complete. Each refund waits at an address derived from a salted commitment to its owner. Only the owner's signature can move it, and recovering publishes the owner's address."
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1798635131
      sinceBlock:
+        26743236
      values:
+        {"$bytecodeAddresses":["eth:0x3D602d80600A3D3981F3363d3d373d3D3D363d73","eth:0xa02D1185ff3C678FC822E60120504f346E35E466"],"$immutable":true,"$precompiles":["ecrecover"],"IMPLEMENTATION":"eth:0xa02D1185ff3C678FC822E60120504f346E35E466"}
      implementationNames:
+        {"eth:0xF13702e9Acf36C65a69ff896738d9a6cb9155028":"RecoveryEscrowFactory"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
+   Status: CREATED
    contract RecoveryEscrow (eth:0xa02D1185ff3C678FC822E60120504f346E35E466) [zkmoney/v6/RecoveryEscrow]
    +++ description: RecoveryEscrow implementation. A clone holds a refund in ETH or a token until the RecoveryEscrowFactory sends it to the address its owner signed.
```

## Source code changes

```diff
.../projects/zkmoneyv6/.flat/RecoveryEscrow.sol    |  481 +++
 .../zkmoneyv6/.flat/RecoveryEscrowFactory.sol      | 4472 ++++++++++++++++++++
 2 files changed, 4953 insertions(+)
```

Generated with discovered.json: 0x7d8f6c4136f9b6b9185d8c270ae36a7fea99cac0

# Diff at Tue, 29 Dec 2026 15:07:37 GMT:

- id: c6138b52
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@84296e4193bb74a64bcb2314ce43dcff3e395767 block: 1797888112
- current timestamp: 1798555660

## Description

A fourth enclave signer is registered under the approved image.

## Watched changes

```diff
    contract TeeRegistry (eth:0x8b705C3519169F29850D156574ec377B686bd9CD) [zkmoney/v6/TeeRegistry] {
    +++ description: Registry of the TEE signers that the zk.money portals accept for withdrawals and refunds. Anyone can register a signer with an AWS Nitro attestation of the enclave image PCR0_HASH that is at most TEE_ATTESTATION_MAX_AGE seconds old. Registration also sends an L1->L2 message to L2_RECIPIENT, whose inclusion the zk.money contracts on Aztec prove to accept the signer there. Registrations are permanent, and the approved image cannot change.
+++ description: Registered TEE signers. Registrations are permanent.
      values.teeSigners.3:
+        "eth:0x7A52F47737A36DAD5Eae0f93233cc72DF0064091"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1797888112 (main branch discovery), not current.

```diff
    contract PlainWithdrawalExecutor_WETH (eth:0x4cF15b2724e5EeF579a08f79574Ec8354EDBaF9B) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      description:
-        "Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
+        "Payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
    }
```

```diff
    contract PlainWithdrawalExecutor_steakUSDC (eth:0x5773073834628C430276Da525aDf48D9CF657689) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      description:
-        "Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
+        "Payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
    }
```

```diff
    contract PreviousPlainWithdrawalExecutor (eth:0x7C8c2147d1BB8B83e0a0501097372de170eE702a) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      description:
-        "Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
+        "Payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
    }
```

```diff
    contract PlainWithdrawalExecutor (eth:0x91446a27F07441677503CcE9e09FD052Eb404241) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      description:
-        "Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
+        "Payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
    }
```

```diff
    contract PlainWithdrawalExecutor_sUSDS (eth:0xF4e5723fadccb2c809109F434e3398c68a8662D0) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      description:
-        "Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
+        "Payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
    }
```

Generated with discovered.json: 0x523c4297991750a3bc833090fd364c8d514e98af

# Diff at Mon, 21 Dec 2026 21:23:02 GMT:

- id: e0dd0f3e
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@190a858fda2900ca46e0b90e492e350256aa7da6 block: 1797415293
- current timestamp: 1797888112

## Description

Deposit addresses now accept ETH and sweep it into the WETH portal, which has the same verifiers and enclaves as the DAI portal. A third enclave signer is registered under the approved image.

## Watched changes

```diff
    contract ForwardingTable (eth:0x001D88C87593a4E7D8A11787609C51063728fd0B) [zkmoney/v6/ForwardingTableByFactory] {
    +++ description: Routing table of zk.money deposit addresses. For each listed token it names the portal that deposit addresses using this table sweep into, and per deposit address factory the fee for the beneficiary and the tip for the sweeper. The beneficiary also receives each registration fee minus the tip. Rows and factory fees can only be added, never changed or removed.
+++ description: Listed tokens with the portal their deposits sweep into and, per deposit address factory, the beneficiary fee and the sweep tip.
+++ severity: MEDIUM
      values.rows.3:
+        {"token":"eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","portal":"eth:0x1343b7E36E0B1aA3d6682BCB772196e24363e416","factories":[["eth:0xCEC2AB6BEDBf11AF9faCfB78d96DDC0d63683f54",100000000000000,170000000000000]]}
    }
```

```diff
    contract PlainWithdrawalExecutor_WETH (eth:0x4cF15b2724e5EeF579a08f79574Ec8354EDBaF9B) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/v6/PlainWithdrawalExecutor"
      sourceHashes:
+        ["0x557fd23f0fa02460a25d8aaf0bf6c04e809f799d3defe2fae4ddd084dee51e2a"]
      description:
+        "Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
      critical:
+        true
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1797506111
      sinceBlock:
+        26649694
      values:
+        {"$bytecodeAddresses":["eth:0x1343b7E36E0B1aA3d6682BCB772196e24363e416","eth:0x4D984A62Ca04D43D909E4a61Ee9d2A7883D3DE90","eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"],"$immutable":true,"ASSET":"eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","BENEFICIARY":"eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","FEE":70000000000000,"PORTAL":"eth:0x1343b7E36E0B1aA3d6682BCB772196e24363e416","SUBSIDY":"eth:0x4D984A62Ca04D43D909E4a61Ee9d2A7883D3DE90"}
      fieldMeta:
+        {"FEE":{"description":"Fee in ASSET (wei) taken from each ordinary withdrawal."},"SUBSIDY":{"description":"Pays relayers of this executor's payouts from operator funds."}}
      implementationNames:
+        {"eth:0x4cF15b2724e5EeF579a08f79574Ec8354EDBaF9B":"PlainWithdrawalExecutor"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract StablecoinWithdrawalExecutor_WETH (eth:0x7E6CB1bf72afB3338D07f6a5014c239b071e6888) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/v6/StablecoinWithdrawalExecutor"
      sourceHashes:
+        ["0x555ba4da47b09e95d431afc282a6e44f675dce5a3219350277df3d4ea8bf612b"]
      description:
+        "Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for."
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1797506111
      sinceBlock:
+        26649694
      values:
+        {"$bytecodeAddresses":["eth:0x1343b7E36E0B1aA3d6682BCB772196e24363e416","eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","eth:0xA478c2975Ab1Ea89e8196811F51A7B7Ade33eB11","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7","eth:0xf6e72Db5454dd049d0788e411b06CfAF16853042"],"$immutable":true,"$precompiles":["ecrecover"],"ASSET":"eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","BENEFICIARY":"eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","FEE":70000000000000,"MAX_DAI_FOR_GAS":"50000000000000000000","PORTAL":"eth:0x1343b7E36E0B1aA3d6682BCB772196e24363e416","PRICE_FEED":"eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","ROUTE_DAI":2,"ROUTE_USDC":0,"ROUTE_USDT":1}
      fieldMeta:
+        {"FEE":{"description":"Fee in ASSET (wei) taken from each ordinary withdrawal."}}
      implementationNames:
+        {"eth:0x7E6CB1bf72afB3338D07f6a5014c239b071e6888":"StablecoinWithdrawalExecutor"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract TeeRegistry (eth:0x8b705C3519169F29850D156574ec377B686bd9CD) [zkmoney/v6/TeeRegistry] {
    +++ description: Registry of the TEE signers that the zk.money portals accept for withdrawals and refunds. Anyone can register a signer with an AWS Nitro attestation of the enclave image PCR0_HASH that is at most TEE_ATTESTATION_MAX_AGE seconds old. Registration also sends an L1->L2 message to L2_RECIPIENT, whose inclusion the zk.money contracts on Aztec prove to accept the signer there. Registrations are permanent, and the approved image cannot change.
+++ description: Registered TEE signers. Registrations are permanent.
      values.teeSigners.2:
+        "eth:0xf979d02168Eb1d4612c5d547399c2850B5FE18f9"
    }
```

```diff
    EOA (eth:0x8c5EE3f90cA6D24eD2e2c1817f0caEE89e521601) {
    +++ description: None
      receivedPermissions.8:
+        {"permission":"interact","from":"eth:0xb213F9d275531BF66ac42447b8a27Ca2fa701E2F","description":"change the subsidy settings and the sweep gas ceiling of each deposit address factory, and withdraw the subsidy's whole balance.","role":".owner"}
    }
```

```diff
    contract DepositSubsidy_WETH (eth:0xb213F9d275531BF66ac42447b8a27Ca2fa701E2F) [zkmoney/v6/DepositSubsidy] {
    +++ description: Pays relayers that sweep zk.money deposit addresses into the PORTAL through the EXECUTOR a subsidy in TOKEN from its own balance, priced by gas and the Chainlink ETH/USD feed. It holds operator funds only, never deposits.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/v6/DepositSubsidy"
      sourceHashes:
+        ["0xcc7d5cb7068310fa06af2a61edcd990b595b41ba3dcf81090bbb81fd11b9b287"]
      description:
+        "Pays relayers that sweep zk.money deposit addresses into the PORTAL through the EXECUTOR a subsidy in TOKEN from its own balance, priced by gas and the Chainlink ETH/USD feed. It holds operator funds only, never deposits."
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1797506111
      sinceBlock:
+        26649694
      values:
+        {"_$depositConfig":{"targetRelayerProfit":70000000000000,"maxSubsidyPerOperation":0,"minCreditedAmount":700000000000000},"$bytecodeAddresses":["eth:0x1343b7E36E0B1aA3d6682BCB772196e24363e416","eth:0x5ecE3b4EBE7137b1b6f92406dE17d9816D585c1c","eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xDAc17f958d2ee523a2206206994597C13d831eC6","eth:0xa0b86991c6218B36C1d19d4a2E9EB0Ce3606eB47"],"$immutable":true,"CLEARED_SLOT_REFUND":4800,"EXECUTOR":"eth:0x5ecE3b4EBE7137b1b6f92406dE17d9816D585c1c","EXECUTOR_PATH_GAS":32500,"FEED_DECIMALS":8,"FRESH_BALANCE_GAS":17100,"owner":"eth:0x8c5EE3f90cA6D24eD2e2c1817f0caEE89e521601","PORTAL":"eth:0x1343b7E36E0B1aA3d6682BCB772196e24363e416","PRICE_FEED":"eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","RESTORED_SLOT_REFUND":2800,"RESTORED_ZERO_SLOT_REFUND":19900,"SWEEP_GAS_DEPLOY_ALLOWANCE":60000,"SWEEP_GAS_SWAP_USDC_HOP":68000,"SWEEP_GAS_SWAP_USDT_HOP":136000,"sweepGasCeilings":{"eth:0x39d79fBA684ee93DD2B416eA3f919709ef6C79BC":{"sipaFactory":"eth:0x39d79fBA684ee93DD2B416eA3f919709ef6C79BC","gas":0},"eth:0x66e270bC4ED9c742dBf95BF5cE1aB3e868dDe4cc":{"sipaFactory":"eth:0x66e270bC4ED9c742dBf95BF5cE1aB3e868dDe4cc","gas":855000},"eth:0xCEC2AB6BEDBf11AF9faCfB78d96DDC0d63683f54":{"sipaFactory":"eth:0xCEC2AB6BEDBf11AF9faCfB78d96DDC0d63683f54","gas":278000}},"TOKEN":"eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","TOKEN_DECIMALS":18,"TX_INTRINSIC_GAS":21000}
      fieldMeta:
+        {"_$depositConfig":{"description":"Target relayer profit, maximum subsidy per sweep and minimum credited amount for a subsidy, in TOKEN wei."},"sweepGasCeilings":{"description":"Deposit address factories whose sweeps the subsidy pays, with the gas each sweep may claim."}}
      implementationNames:
+        {"eth:0xb213F9d275531BF66ac42447b8a27Ca2fa701E2F":"DepositSubsidy"}
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

## Source code changes

```diff
.../zkmoneyv6/.flat/DepositSubsidy_WETH.sol        | 4962 ++++++++++++
 .../.flat/PlainWithdrawalExecutor_WETH.sol         | 4458 +++++++++++
 .../.flat/StablecoinWithdrawalExecutor_WETH.sol    | 8263 ++++++++++++++++++++
 3 files changed, 17683 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1797415293 (main branch discovery), not current.

```diff
+   Status: CREATED
    contract MultiStepExecutor (eth:0xb1CCd623cbc0a7342dc4a79EA54806Dad998C742) [zkmoney/v6/MultiStepExecutor]
    +++ description: Payout contract for withdrawals that convert funds in the same transaction. It pays the relayer tip, then runs the transfers and calls committed on Aztec. If they fail, the account the withdrawal names can recover the full amount.
```

Generated with discovered.json: 0xcd35f23f78f9c26f84f34997d4e6ea22f05c5eb7

# Diff at Wed, 16 Dec 2026 10:02:42 GMT:

- id: b92fc6a4
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@31604b7973b7c4917eda64df96e5bc9d29e7e20a block: 1796898980
- current timestamp: 1797415293

## Description

PortalFactory lists three new OxidePortals with the DAI portal's verifiers, TEE registry and rollup: AZTEC, WETH and WBTC. Each is empty. Deposit capacities are 12,000,000 AZTEC, 60 WETH and 1.6001 WBTC, transaction caps 600,000 AZTEC, 3 WETH and 0.09 WBTC.

## Watched changes

```diff
    contract PortalFactory (eth:0xCeae64c7211a2208afFc4F396ADD1D46996Cd2A2) [zkmoney/v6/PortalFactory] {
    +++ description: Deploys OxidePortals that share its TEE_REGISTRY and refund verifiers. Each portal is a separate escrow for one token and one L2 token contract, and nothing in a deployed portal refers back to the factory.
+++ description: OxidePortals deployed by this factory.
      values.portals.3:
+        "eth:0x9A7cB6392306A15C48F0DC34475b7cA6bdE3D2E4"
+++ description: OxidePortals deployed by this factory.
      values.portals.4:
+        "eth:0x1343b7E36E0B1aA3d6682BCB772196e24363e416"
+++ description: OxidePortals deployed by this factory.
      values.portals.5:
+        "eth:0x0eBfB56810Fa95e8B0A4cAFe4a58fF1A630F5635"
    }
```

```diff
+   Status: CREATED
    contract OxidePortal_AZTEC (eth:0x0eBfB56810Fa95e8B0A4cAFe4a58fF1A630F5635) [zkmoney/v6/OxidePortal]
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from L2_TOKEN and a signature from a TEE signer registered in the TEE_REGISTRY. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. A refund needs a zk proof against that snapshot and a registered signer's signature.
```

```diff
+   Status: CREATED
    contract OxidePortal_WETH (eth:0x1343b7E36E0B1aA3d6682BCB772196e24363e416) [zkmoney/v6/OxidePortal]
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from L2_TOKEN and a signature from a TEE signer registered in the TEE_REGISTRY. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. A refund needs a zk proof against that snapshot and a registered signer's signature.
```

```diff
+   Status: CREATED
    contract OxidePortal_WBTC (eth:0x9A7cB6392306A15C48F0DC34475b7cA6bdE3D2E4) [zkmoney/v6/OxidePortal]
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from L2_TOKEN and a signature from a TEE signer registered in the TEE_REGISTRY. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. A refund needs a zk proof against that snapshot and a registered signer's signature.
```

## Source code changes

```diff
.../projects/zkmoneyv6/.flat/OxidePortal_AZTEC.sol | 4873 ++++++++++++++++++++
 .../projects/zkmoneyv6/.flat/OxidePortal_WBTC.sol  | 4873 ++++++++++++++++++++
 .../projects/zkmoneyv6/.flat/OxidePortal_WETH.sol  | 4873 ++++++++++++++++++++
 3 files changed, 14619 insertions(+)
```

Generated with discovered.json: 0x72dfa48ddd7ad68b600504d9bf50cfa6c7e2bcf6

# Diff at Mon, 14 Dec 2026 17:53:29 GMT:

- id: aef2547d
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796898980
- current timestamp: 1796898980

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796898980 (main branch discovery), not current.

```diff
    contract ForwardingTable (eth:0x001D88C87593a4E7D8A11787609C51063728fd0B) [zkmoney/v6/ForwardingTableByFactory] {
    +++ description: Routing table of zk.money deposit addresses. For each listed token it names the portal that deposit addresses using this table sweep into, and per deposit address factory the fee for the beneficiary and the tip for the sweeper. The beneficiary also receives each registration fee minus the tip. Rows and factory fees can only be added, never changed or removed.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PreviousRegistrationSIPA (eth:0x0dfaF0E5521CB1aEFfcA4458888e39374095eF93) [zkmoney/v6/RegistrationSIPA] {
    +++ description: Implementation of zk.money registration addresses. Sweeping a funded clone registers the name through the current RegistrationController of the NameRegistry, pays the committed and listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
      values.$bytecodeAddresses:
+        ["eth:0x0dfaF0E5521CB1aEFfcA4458888e39374095eF93","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract StablecoinWithdrawalExecutor (eth:0x13010e90e7F565f3b8244dc7D742D36215F75937) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      values.$bytecodeAddresses:
+        ["eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xA478c2975Ab1Ea89e8196811F51A7B7Ade33eB11","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7","eth:0xf6e72Db5454dd049d0788e411b06CfAF16853042"]
    }
```

```diff
    contract NitroValidator (eth:0x13114c5C847a414D20755DBc2eCbe00cc98039DF) [zkmoney/NitroValidator] {
    +++ description: Validates AWS Nitro enclave attestations against the certificate chain verified by the CertManager.
      values.$bytecodeAddresses:
+        ["eth:0xe3DDDf3D4B624F49B4CeB81807338CCa14f5dd86"]
    }
```

```diff
    contract NamePortal (eth:0x158161B257f9bAD34C12Dd8D52638424b216c3a2) [zkmoney/v6/NamePortal] {
    +++ description: Announces a zk.money name on Aztec. Anyone can send an L1->L2 message carrying a named account's name hash and bootstrap key to an Aztec address of their choice. It accepts only accounts deployed by ACCOUNT_FACTORY.
      values.$bytecodeAddresses:
+        ["eth:0x187d19EccBf2909AD3d71B798A8704D950b9C3ee","eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a"]
    }
```

```diff
    contract LegacySIPAFactory (eth:0x186C20F0F294378E1DecA7419c667e44c73E992C) [zkmoney/v6/SIPAFactory] {
    +++ description: Deploys zk.money deposit addresses (SIPAs) as deterministic clones. A clone counts as blessed when its implementation was blessed and its ForwardingTable approved. Each clone's code and table are fixed in its address. New clones take the current implementation for their intent.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OxideAccountFactory (eth:0x187d19EccBf2909AD3d71B798A8704D950b9C3ee) [zkmoney/OxideAccountFactory] {
    +++ description: Permissionless factory for deterministic L1 accounts. The implementation is immutable and there is no administrator.
      values.$bytecodeAddresses:
+        ["eth:0xdA0D7cD0f49cE7b1D04bf03eE56374a8981c2844"]
    }
```

```diff
    contract PreviousAddPasskeySIPA (eth:0x1890474918E04447B0aB718fFE60DF749d953DC4) [zkmoney/v6/AddPasskeySIPA] {
    +++ description: Implementation of zk.money addresses that add a passkey to a user's L1 account. Sweeping a funded clone swaps USDC or USDT to DAI and runs the account operation fixed in the clone's address through the ERC-4337 EntryPoint, signed by the account's current keys: it adds the passkey, writes the user record and announces the account on Aztec through the NAME_PORTAL. It then pays the listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
      values.$bytecodeAddresses:
+        ["eth:0x158161B257f9bAD34C12Dd8D52638424b216c3a2","eth:0x187d19EccBf2909AD3d71B798A8704D950b9C3ee","eth:0x1890474918E04447B0aB718fFE60DF749d953DC4","eth:0x4337084D9E255Ff0702461CF8895CE9E3b5Ff108","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract RegistrationSIPA (eth:0x1cd084Cf20F87693FdC3f662544148d751487377) [zkmoney/v6/RegistrationSIPA] {
    +++ description: Implementation of zk.money registration addresses. Sweeping a funded clone registers the name through the current RegistrationController of the NameRegistry, pays the committed and listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
      values.$bytecodeAddresses:
+        ["eth:0x001D88C87593a4E7D8A11787609C51063728fd0B","eth:0x158161B257f9bAD34C12Dd8D52638424b216c3a2","eth:0x187d19EccBf2909AD3d71B798A8704D950b9C3ee","eth:0x1cd084Cf20F87693FdC3f662544148d751487377","eth:0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599","eth:0x4337084D9E255Ff0702461CF8895CE9E3b5Ff108","eth:0x66a9893cC07D91D95644AEDD05D03f95e1dBA8Af","eth:0x66e270bC4ED9c742dBf95BF5cE1aB3e868dDe4cc","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xCBb7c0000ab88B473B1F5afd9ef808440eED33be","eth:0xDAc17f958d2ee523a2206206994597C13d831eC6","eth:0xEeeeeeeEEEeEEeeEEeeEEeEEEEEeeEEEeeEeEeed","eth:0xa0b86991c6218B36C1d19d4a2E9EB0Ce3606eB47","eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7","eth:0xf6e72Db5454dd049d0788e411b06CfAF16853042"]
    }
```

```diff
    contract OxidePortal_sUSDS (eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8) [zkmoney/v6/OxidePortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from L2_TOKEN and a signature from a TEE signer registered in the TEE_REGISTRY. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. A refund needs a zk proof against that snapshot and a registered signer's signature.
      values.$bytecodeAddresses:
+        ["eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","eth:0x603B06cEcC1d537Aad83f1d46651e32014c5B6aD","eth:0x880F3C8356A930522896A7c539157D4c87F95377","eth:0x8b705C3519169F29850D156574ec377B686bd9CD","eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f","eth:0xF15780eB45c49a7cB4FB0BF178D3DaF0F1D68c8a","eth:0xFD2a12658A82d7156DA56c7A8d49A69fC966c8D1","eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD","eth:0xa460C3130D1701a94f76d1122362C0D127f1C6A3"]
    }
```

```diff
    contract StablecoinWithdrawalExecutor_steakUSDC (eth:0x36988Cca06290292485D8Ce52b8b55E30de99Ff3) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      values.$bytecodeAddresses:
+        ["eth:0x4a29C4b0ED569621f0B38Aa2EF7633A950207bDf","eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","eth:0xA478c2975Ab1Ea89e8196811F51A7B7Ade33eB11","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xbeef088055857739C12CD3765F20b7679Def0f51","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7","eth:0xf6e72Db5454dd049d0788e411b06CfAF16853042"]
    }
```

```diff
    contract AddPasskeySIPAFactory (eth:0x39d79fBA684ee93DD2B416eA3f919709ef6C79BC) [zkmoney/v6/SIPAFactoryByType] {
    +++ description: Deploys zk.money deposit addresses (SIPAs) of one type as deterministic clones of IMPLEMENTATION, which its constructor deployed and which routes through FORWARDING_TABLE. Both are immutable and the factory has no owner, so the code of its deposit addresses never changes.
      values.$bytecodeAddresses:
+        ["eth:0x001D88C87593a4E7D8A11787609C51063728fd0B","eth:0xd52D9A0aCdA8971eea8dA24bB78770d4b9b06a0b"]
    }
```

```diff
    contract DepositSubsidy (eth:0x3bE0A2FFfD04E7331e5a585e886707f82DF1a088) [zkmoney/v6/DepositSubsidy] {
    +++ description: Pays relayers that sweep zk.money deposit addresses into the PORTAL through the EXECUTOR a subsidy in TOKEN from its own balance, priced by gas and the Chainlink ETH/USD feed. It holds operator funds only, never deposits.
      values.$bytecodeAddresses:
+        ["eth:0x5ecE3b4EBE7137b1b6f92406dE17d9816D585c1c","eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042","eth:0xDAc17f958d2ee523a2206206994597C13d831eC6","eth:0xa0b86991c6218B36C1d19d4a2E9EB0Ce3606eB47"]
    }
```

```diff
    contract AcrossBridgeEscrowFactory (eth:0x482fCB714Eb34075453a9e5954EbEe9c85BC9142) [zkmoney/v6/AcrossBridgeEscrowFactory] {
    +++ description: Bridge-out on withdraw: a withdrawal can pay DAI to an AcrossBridgeEscrow clone whose destination chain, recipient, Across fee, tip and recovery commitment are fixed in its address. Anyone can deploy and execute a funded clone.
      values.$bytecodeAddresses:
+        ["eth:0x49e5A38c822E22222D1c7A7445e73B33B484EfF6","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F"]
    }
```

```diff
    contract AcrossBridgeEscrow (eth:0x49e5A38c822E22222D1c7A7445e73B33B484EfF6) [zkmoney/v6/AcrossBridgeEscrow] {
    +++ description: AcrossBridgeEscrow implementation. A clone swaps its DAI to USDC or USDT on the Curve 3pool and deposits it into Across's SpokePool, whose relayers pay the recipient on the destination chain. If the deposit is never filled, Across refunds the clone, and only the recovery key committed in its address can move the funds.
      values.$bytecodeAddresses:
+        ["eth:0x482fCB714Eb34075453a9e5954EbEe9c85BC9142","eth:0x49e5A38c822E22222D1c7A7445e73B33B484EfF6","eth:0x5c7BCd6E7De5423a257D81B442095A1a6ced35C5","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract OxidePortal_steakUSDC (eth:0x4a29C4b0ED569621f0B38Aa2EF7633A950207bDf) [zkmoney/v6/OxidePortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from L2_TOKEN and a signature from a TEE signer registered in the TEE_REGISTRY. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. A refund needs a zk proof against that snapshot and a registered signer's signature.
      values.$bytecodeAddresses:
+        ["eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","eth:0x603B06cEcC1d537Aad83f1d46651e32014c5B6aD","eth:0x880F3C8356A930522896A7c539157D4c87F95377","eth:0x8b705C3519169F29850D156574ec377B686bd9CD","eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f","eth:0xF15780eB45c49a7cB4FB0BF178D3DaF0F1D68c8a","eth:0xFD2a12658A82d7156DA56c7A8d49A69fC966c8D1","eth:0xa460C3130D1701a94f76d1122362C0D127f1C6A3","eth:0xbeef088055857739C12CD3765F20b7679Def0f51"]
    }
```

```diff
    contract PreviousForwardingTable (eth:0x4cb0082B40d3CeE3Cf5237282d34B51129FF49Bd) [zkmoney/v6/ForwardingTable] {
    +++ description: Routing table of zk.money deposit addresses. For each listed token it names the portal that deposit addresses using this table sweep into, and per intent the fee for the beneficiary and the tip for the sweeper. Rows and intents can only be added, never changed or removed.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract LegacyUserOpSIPA (eth:0x5180f0659D021368CDF5c4499967B9A329C775A0) [zkmoney/v6/UserOpSIPA] {
    +++ description: Implementation of zk.money deposit addresses that carry an operation of the user's L1 account. Sweeping a funded clone executes the account operation fixed in the clone's address through the ERC-4337 EntryPoint, with the user's signature, then pays the listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
      values.$bytecodeAddresses:
+        ["eth:0x4337084D9E255Ff0702461CF8895CE9E3b5Ff108","eth:0x5180f0659D021368CDF5c4499967B9A329C775A0","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract DepositSubsidy_sUSDS (eth:0x51EBFD028D05398eA8Af6EdF90B3af435b49C286) [zkmoney/v6/DepositSubsidy] {
    +++ description: Pays relayers that sweep zk.money deposit addresses into the PORTAL through the EXECUTOR a subsidy in TOKEN from its own balance, priced by gas and the Chainlink ETH/USD feed. It holds operator funds only, never deposits.
      values.$bytecodeAddresses:
+        ["eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8","eth:0x5ecE3b4EBE7137b1b6f92406dE17d9816D585c1c","eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","eth:0xDAc17f958d2ee523a2206206994597C13d831eC6","eth:0xa0b86991c6218B36C1d19d4a2E9EB0Ce3606eB47","eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD"]
    }
```

```diff
    contract FeePool (eth:0x531e145176Ffc4bA2c7Ef12f4Ce1bb75AEE88c2C) [zkmoney/v6/FeePool] {
    +++ description: Holds the AZTEC that fee releases pay and lets listed spenders pull it within a rate cap until their expiry. A spender's reserve is protected from spenders listed later.
      values.$bytecodeAddresses:
+        ["eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","eth:0xFa3Eb0bea439F1Dccc317946Ca11fB3E2d61A666"]
    }
```

```diff
    contract PreviousSIPAFactory (eth:0x532eDc4A4113602c18029d80d9770d959c52AEd7) [zkmoney/v6/SIPAFactory] {
    +++ description: Deploys zk.money deposit addresses (SIPAs) as deterministic clones. A clone counts as blessed when its implementation was blessed and its ForwardingTable approved. Each clone's code and table are fixed in its address. New clones take the current implementation for their intent.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ZKTranscriptLib (eth:0x53a5471615868c8C82595ed1EEA2bb66e4beCF82) [zkmoney/ResolverVerifierLibrary] {
    +++ description: Runtime library immutably linked into the zk.money resolver verifier. It evaluates circuit constraints or derives Fiat-Shamir challenges for zero-knowledge UltraHonk proofs.
      values.$bytecodeAddresses:
+        ["eth:0x53a5471615868c8C82595ed1EEA2bb66e4beCF82"]
      values.$stateless:
+        true
    }
```

```diff
    contract PlainWithdrawalExecutor_steakUSDC (eth:0x5773073834628C430276Da525aDf48D9CF657689) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      values.$bytecodeAddresses:
+        ["eth:0x4a29C4b0ED569621f0B38Aa2EF7633A950207bDf","eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","eth:0x809B50F34E245A93E4759E1aC4a2A366B8849C59","eth:0xbeef088055857739C12CD3765F20b7679Def0f51"]
    }
```

```diff
    contract OperationExecutor (eth:0x5ecE3b4EBE7137b1b6f92406dE17d9816D585c1c) [zkmoney/OperationExecutor] {
    +++ description: Permissionless helper that executes a call and forwards the resulting token payout to the caller. Used by finalizers to collect fees and subsidies.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract TokenJar (eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8) [zkmoney/v6/TokenJar] {
    +++ description: Collects zk.money's fees in any token. Only the releaser can move them out.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract RegistrationSIPAFactory (eth:0x66e270bC4ED9c742dBf95BF5cE1aB3e868dDe4cc) [zkmoney/v6/SIPAFactoryByType] {
    +++ description: Deploys zk.money deposit addresses (SIPAs) of one type as deterministic clones of IMPLEMENTATION, which its constructor deployed and which routes through FORWARDING_TABLE. Both are immutable and the factory has no owner, so the code of its deposit addresses never changes.
      values.$bytecodeAddresses:
+        ["eth:0x001D88C87593a4E7D8A11787609C51063728fd0B","eth:0x1cd084Cf20F87693FdC3f662544148d751487377"]
    }
```

```diff
    contract MigrationExecutor (eth:0x70E9c762B02Ec645DF4BC2456271805cba80126c) [zkmoney/v6/MigrationExecutor] {
    +++ description: Payout contract that moves refunds from the frozen SOURCE_PORTAL into DESTINATION_PORTAL. Only SOURCE_PORTAL can call it. It deposits the refund, minus the relayer tip committed in the refund, into DESTINATION_PORTAL for the recipient commitment the refund names.
      values.$bytecodeAddresses:
+        ["eth:0x2988ce414CA04787E081634793a3c09041829ABf","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042","eth:0xdf410ad448A0f7165181FBdB32f8896f4a0d9449"]
    }
```

```diff
    contract PreviousStablecoinWithdrawalExecutor (eth:0x7929694e5353ebE5908305aD680Dd600B08a99Ff) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      values.$bytecodeAddresses:
+        ["eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0x88ef976262BF715a3B0D24146fC3bb1B18464e61","eth:0xA478c2975Ab1Ea89e8196811F51A7B7Ade33eB11","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7","eth:0xf6e72Db5454dd049d0788e411b06CfAF16853042"]
    }
```

```diff
    contract PreviousPlainWithdrawalExecutor (eth:0x7C8c2147d1BB8B83e0a0501097372de170eE702a) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      values.$bytecodeAddresses:
+        ["eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0x88ef976262BF715a3B0D24146fC3bb1B18464e61","eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042","eth:0xa53659a22e3d5b55d2301691A97f42ff663199D6"]
    }
```

```diff
    contract SkyEscrowFactory (eth:0x7F890e5DF3B4165D1cE4E9A42e97C44f1d7dCc09) [zkmoney/SkyEscrowFactory] {
    +++ description: Deploys deterministic escrows for moving funds between the DAI and sUSDS portals. Anyone can execute a funded escrow. Its implementation and routes are immutable.
      values.$bytecodeAddresses:
+        ["eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xB61D97Faf96ec8de617aAF54F4764d01cfd25b8b","eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042","eth:0xFE0B2B24cca52D1680103E258985A5aCA33742d5","eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD"]
    }
```

```diff
    contract FrozenNotesRefundVerifier (eth:0x880F3C8356A930522896A7c539157D4c87F95377) [zkmoney/v6/FrozenNotesRefundVerifier] {
    +++ description: UltraHonk verifier for refunds of notes that were unspent when the zk.money portal froze. Its verification key is immutable.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract TeeRegistry (eth:0x8b705C3519169F29850D156574ec377B686bd9CD) [zkmoney/v6/TeeRegistry] {
    +++ description: Registry of the TEE signers that the zk.money portals accept for withdrawals and refunds. Anyone can register a signer with an AWS Nitro attestation of the enclave image PCR0_HASH that is at most TEE_ATTESTATION_MAX_AGE seconds old. Registration also sends an L1->L2 message to L2_RECIPIENT, whose inclusion the zk.money contracts on Aztec prove to accept the signer there. Registrations are permanent, and the approved image cannot change.
      values.$bytecodeAddresses:
+        ["eth:0x13114c5C847a414D20755DBc2eCbe00cc98039DF","eth:0x603B06cEcC1d537Aad83f1d46651e32014c5B6aD","eth:0xe3DDDf3D4B624F49B4CeB81807338CCa14f5dd86"]
    }
```

```diff
    contract SwapEscrowFactory (eth:0x8F4105a55C457D796Adab90d5D9E649861E81625) [zkmoney/SwapEscrowFactoryV2] {
    +++ description: Swap-on-withdraw: a withdrawal can pay DAI to a SwapEscrowV2 clone whose route, recipient, gas share and tip are fixed in its address. Anyone can deploy and execute a funded clone to pay USDC, USDT, ETH or DAI to the recipient.
      values.$bytecodeAddresses:
+        ["eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xc953308e66DA19881d8ddD240E6369Db8Ef72Ab9"]
    }
```

```diff
    contract PlainWithdrawalExecutor (eth:0x91446a27F07441677503CcE9e09FD052Eb404241) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      values.$bytecodeAddresses:
+        ["eth:0x3b79392F26797A03D8AA44d2740C7544F7adaBD2","eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042"]
    }
```

```diff
    contract MigrationExecutor_sUSDS (eth:0x92270578f3A311B3ced0019a4E15701e7405b4AE) [zkmoney/v6/MigrationExecutor] {
    +++ description: Payout contract that moves refunds from the frozen SOURCE_PORTAL into DESTINATION_PORTAL. Only SOURCE_PORTAL can call it. It deposits the refund, minus the relayer tip committed in the refund, into DESTINATION_PORTAL for the recipient commitment the refund names.
      values.$bytecodeAddresses:
+        ["eth:0x1CDdB370320AF73dD871f28193Ff394D11e38453","eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xD7Ae00b91ba0B8e0240B22Cd75fE447d177C260f","eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD"]
    }
```

```diff
    contract LegacyRegistrationSIPA (eth:0x96A52ed47Af73423D4b8a920913e5c1ceFdC1319) [zkmoney/v6/RegistrationSIPA] {
    +++ description: Implementation of zk.money registration addresses. Sweeping a funded clone registers the name through the current RegistrationController of the NameRegistry, pays the committed and listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
      values.$bytecodeAddresses:
+        ["eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0x96A52ed47Af73423D4b8a920913e5c1ceFdC1319","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract Resolver (eth:0x97b4f759E24343B208DDC0CcE11eCa4114f9D1E2) [zkmoney/Resolver] {
    +++ description: ENS resolver for zk.money names. It returns a deposit address derived from a resolver operator's answer, which must come with a zk proof that it matches the user's registered keys and L2 address in the AccountMetadataRegistry.
      values.$bytecodeAddresses:
+        ["eth:0xCEC2AB6BEDBf11AF9faCfB78d96DDC0d63683f54","eth:0xE80d96eB67c620b0708E1949fd2a79fdACa553aE","eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a"]
    }
```

```diff
    contract ExchangeReleaser (eth:0x997498659ec4363BBbe7F2eae07CdC21CC146D39) [zkmoney/v6/ExchangeReleaser] {
    +++ description: Releaser of the TOKEN_JAR. Anyone can take up to maxReleaseLength of the jar's token balances by paying threshold of the resource token to resourceRecipient, plus the protocol fee that Uniswap's FEE_CONTROLLER sets (at most 10% of threshold).
      values.$bytecodeAddresses:
+        ["eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","eth:0xfEeC0FEE579Be52a5409cd75a42bCc9E6b149EF8"]
    }
```

```diff
    contract FrozenDepositsRefundVerifier (eth:0xa460C3130D1701a94f76d1122362C0D127f1C6A3) [zkmoney/v6/FrozenDepositsRefundVerifier] {
    +++ description: UltraHonk verifier for refunds of deposits that reached Aztec but were unspent when the zk.money portal froze. Its verification key is immutable.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract NameRegistry (eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a) [zkmoney/NameRegistry] {
    +++ description: Registry of zk.money names. It points to the RegistrationController and the AccountMetadataRegistry, which together decide where payments to a zk.money name resolve to.
      values.$bytecodeAddresses:
+        ["eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a"]
    }
```

```diff
    contract SkyEscrow (eth:0xB61D97Faf96ec8de617aAF54F4764d01cfd25b8b) [zkmoney/SkyEscrow] {
    +++ description: Implementation for savings conversion escrows. Each clone fixes the route, deposit commitment, relayer tip and recovery commitment in its address. It converts DAI into sUSDS or redeposits DAI after a savings withdrawal. The recovery account can reclaim stranded tokens, including shares taken without redemption.
      values.$bytecodeAddresses:
+        ["eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8","eth:0x3225737a9Bbb6473CB4a45b7244ACa2BeFdB276A","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0x7F890e5DF3B4165D1cE4E9A42e97C44f1d7dCc09","eth:0xB61D97Faf96ec8de617aAF54F4764d01cfd25b8b","eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042","eth:0xFE0B2B24cca52D1680103E258985A5aCA33742d5","eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD","eth:0xdC035D45d973E3EC169d2276DDab16f1e407384F"]
    }
```

```diff
    contract FPCFunderFeePool (eth:0xBcF4EEE4193449C877E7Ce2e0B029BBC31c4501D) [zkmoney/v6/FPCFunderFeePool] {
    +++ description: Spender of the FEE_POOL. Anyone can make it pull AZTEC from the pool and bridge it as Fee Juice to the zk.money fee-paying contract on Aztec (L2_BENEFICIARY), which pays L2 fees for users.
      values.$bytecodeAddresses:
+        ["eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","eth:0x531e145176Ffc4bA2c7Ef12f4Ce1bb75AEE88c2C","eth:0x534361be805CA30Bdb6404eC5E6cDAFFB3E9f3b3","eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f"]
    }
```

```diff
    contract LegacyDepositSIPA (eth:0xBFe3dE3C4466cbC5803A756847208c69B3BAe401) [zkmoney/v6/DepositSIPA] {
    +++ description: Implementation of zk.money deposit addresses. Anyone can sweep a funded clone, which swaps USDC or USDT to DAI (newer implementations also wrap ETH and swap cbBTC to WBTC), pays the fees its ForwardingTable lists and deposits the rest into the portal that table names for the token, for the recipient fixed in the clone's address. The recipient's account can recover any funds from the clone.
      values.$bytecodeAddresses:
+        ["eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xBFe3dE3C4466cbC5803A756847208c69B3BAe401","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract RelationsLib (eth:0xC4b631c02Aa134D83237D798aF501B3389e0ebAe) [zkmoney/ResolverVerifierLibrary] {
    +++ description: Runtime library immutably linked into the zk.money resolver verifier. It evaluates circuit constraints or derives Fiat-Shamir challenges for zero-knowledge UltraHonk proofs.
      values.$bytecodeAddresses:
+        ["eth:0xC4b631c02Aa134D83237D798aF501B3389e0ebAe"]
      values.$stateless:
+        true
    }
```

```diff
    contract SwapEscrow (eth:0xc953308e66DA19881d8ddD240E6369Db8Ef72Ab9) [zkmoney/SwapEscrowV2] {
    +++ description: SwapEscrowV2 implementation. A clone swaps via the Curve 3pool (and Uniswap for ETH) with a slippage bound of 100 bps for stablecoins and 200 bps against the Chainlink ETH/USD price for ETH. It can first swap a capped share of the DAI to ETH for the recipient's gas. If the swap cannot execute, only the recovery key committed in the clone's address can move the funds.
      values.$bytecodeAddresses:
+        ["eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","eth:0x66a9893cC07D91D95644AEDD05D03f95e1dBA8Af","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0x8F4105a55C457D796Adab90d5D9E649861E81625","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xA478c2975Ab1Ea89e8196811F51A7B7Ade33eB11","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xc953308e66DA19881d8ddD240E6369Db8Ef72Ab9","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract OxidePortal (eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042) [zkmoney/v6/OxidePortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from L2_TOKEN and a signature from a TEE signer registered in the TEE_REGISTRY. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. A refund needs a zk proof against that snapshot and a registered signer's signature.
      values.$bytecodeAddresses:
+        ["eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","eth:0x603B06cEcC1d537Aad83f1d46651e32014c5B6aD","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0x880F3C8356A930522896A7c539157D4c87F95377","eth:0x8b705C3519169F29850D156574ec377B686bd9CD","eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f","eth:0xF15780eB45c49a7cB4FB0BF178D3DaF0F1D68c8a","eth:0xFD2a12658A82d7156DA56c7A8d49A69fC966c8D1","eth:0xa460C3130D1701a94f76d1122362C0D127f1C6A3"]
    }
```

```diff
    contract PortalFactory (eth:0xCeae64c7211a2208afFc4F396ADD1D46996Cd2A2) [zkmoney/v6/PortalFactory] {
    +++ description: Deploys OxidePortals that share its TEE_REGISTRY and refund verifiers. Each portal is a separate escrow for one token and one L2 token contract, and nothing in a deployed portal refers back to the factory.
      values.$bytecodeAddresses:
+        ["eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","eth:0x880F3C8356A930522896A7c539157D4c87F95377","eth:0x8b705C3519169F29850D156574ec377B686bd9CD","eth:0xF15780eB45c49a7cB4FB0BF178D3DaF0F1D68c8a","eth:0xa460C3130D1701a94f76d1122362C0D127f1C6A3"]
    }
```

```diff
    contract DepositSIPAFactory (eth:0xCEC2AB6BEDBf11AF9faCfB78d96DDC0d63683f54) [zkmoney/v6/SIPAFactoryByType] {
    +++ description: Deploys zk.money deposit addresses (SIPAs) of one type as deterministic clones of IMPLEMENTATION, which its constructor deployed and which routes through FORWARDING_TABLE. Both are immutable and the factory has no owner, so the code of its deposit addresses never changes.
      values.$bytecodeAddresses:
+        ["eth:0x001D88C87593a4E7D8A11787609C51063728fd0B","eth:0xfF7F1a6356f5d2D801837a1F562dD1667d8509Aa"]
    }
```

```diff
    contract PreviousDepositSIPA (eth:0xCf6B670FEbDf61C4b52c30a9958631161d7294FE) [zkmoney/v6/DepositSIPA] {
    +++ description: Implementation of zk.money deposit addresses. Anyone can sweep a funded clone, which swaps USDC or USDT to DAI (newer implementations also wrap ETH and swap cbBTC to WBTC), pays the fees its ForwardingTable lists and deposits the rest into the portal that table names for the token, for the recipient fixed in the clone's address. The recipient's account can recover any funds from the clone.
      values.$bytecodeAddresses:
+        ["eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xCf6B670FEbDf61C4b52c30a9958631161d7294FE","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract AddPasskeySIPA (eth:0xd52D9A0aCdA8971eea8dA24bB78770d4b9b06a0b) [zkmoney/v6/AddPasskeySIPA] {
    +++ description: Implementation of zk.money addresses that add a passkey to a user's L1 account. Sweeping a funded clone swaps USDC or USDT to DAI and runs the account operation fixed in the clone's address through the ERC-4337 EntryPoint, signed by the account's current keys: it adds the passkey, writes the user record and announces the account on Aztec through the NAME_PORTAL. It then pays the listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
      values.$bytecodeAddresses:
+        ["eth:0x001D88C87593a4E7D8A11787609C51063728fd0B","eth:0x158161B257f9bAD34C12Dd8D52638424b216c3a2","eth:0x187d19EccBf2909AD3d71B798A8704D950b9C3ee","eth:0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599","eth:0x39d79fBA684ee93DD2B416eA3f919709ef6C79BC","eth:0x4337084D9E255Ff0702461CF8895CE9E3b5Ff108","eth:0x66a9893cC07D91D95644AEDD05D03f95e1dBA8Af","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xCBb7c0000ab88B473B1F5afd9ef808440eED33be","eth:0xDAc17f958d2ee523a2206206994597C13d831eC6","eth:0xEeeeeeeEEEeEEeeEEeeEEeEEEEEeeEEEeeEeEeed","eth:0xa0b86991c6218B36C1d19d4a2E9EB0Ce3606eB47","eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf","eth:0xd52D9A0aCdA8971eea8dA24bB78770d4b9b06a0b","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7","eth:0xf6e72Db5454dd049d0788e411b06CfAF16853042"]
    }
```

```diff
    contract TokenJarThresholdSetter (eth:0xd8dAD38BAc0800DA621AD3585577B1382491443D) [zkmoney/v6/TokenJarThresholdSetter] {
    +++ description: Config setter of the fee releaser, without an owner. Anyone can set the release threshold to the amount of AZTEC worth TARGET_USD, priced from the Aztec rollup's fee asset price and Chainlink's ETH/USD feed, paid to RECIPIENT. Without a fresh price, or once the rollup is no longer canonical, it closes releases.
      values.$bytecodeAddresses:
+        ["eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","eth:0x531e145176Ffc4bA2c7Ef12f4Ce1bb75AEE88c2C","eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f"]
    }
```

```diff
    contract StablecoinWithdrawalExecutor_sUSDS (eth:0xD9a52180cf5f0F8378Df03bb7Bb54d23413CA2B5) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      values.$bytecodeAddresses:
+        ["eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8","eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","eth:0xA478c2975Ab1Ea89e8196811F51A7B7Ade33eB11","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7","eth:0xf6e72Db5454dd049d0788e411b06CfAF16853042"]
    }
```

```diff
    contract OxideAccount (eth:0xdA0D7cD0f49cE7b1D04bf03eE56374a8981c2844) [zkmoney/OxideAccount] {
    +++ description: Immutable implementation of users' L1 accounts. The bootstrap key authorizes the first passkey. Once a passkey is installed, only the user's passkeys can authorize operations and manage keys. The last passkey cannot be removed. Deposit recovery checks signatures against this account.
      values.$bytecodeAddresses:
+        ["eth:0x4337084D9E255Ff0702461CF8895CE9E3b5Ff108","eth:0xdA0D7cD0f49cE7b1D04bf03eE56374a8981c2844"]
    }
```

```diff
    contract AccountMetadataRegistry (eth:0xDA79Bae4485c40291363D885Aae5B543d2D0Efa9) [zkmoney/AccountMetadataRegistry] {
    +++ description: Stores user records (Aztec L2 address, keys, chosen resolver operator) and resolver operator entries. User records can be written by the user or by the RegistrationController. Anyone can register as a resolver operator.
      values.$bytecodeAddresses:
+        ["eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a"]
    }
```

```diff
    contract CertManager (eth:0xe3DDDf3D4B624F49B4CeB81807338CCa14f5dd86) [zkmoney/CertManager] {
    +++ description: Verifies and caches AWS Nitro attestation certificates. The only trust anchor is the hardcoded AWS Nitro root certificate.
      values.$bytecodeAddresses:
+        ["eth:0x1A5b9d985b1A590818d95C9D08185b19DbC81A59"]
    }
```

```diff
    contract DepositSubsidy_steakUSDC (eth:0xE57D6F3aaf05087Fb66aCFC3B5682Be54599d088) [zkmoney/v6/DepositSubsidy] {
    +++ description: Pays relayers that sweep zk.money deposit addresses into the PORTAL through the EXECUTOR a subsidy in TOKEN from its own balance, priced by gas and the Chainlink ETH/USD feed. It holds operator funds only, never deposits.
      values.$bytecodeAddresses:
+        ["eth:0x4a29C4b0ED569621f0B38Aa2EF7633A950207bDf","eth:0x5ecE3b4EBE7137b1b6f92406dE17d9816D585c1c","eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","eth:0xDAc17f958d2ee523a2206206994597C13d831eC6","eth:0xa0b86991c6218B36C1d19d4a2E9EB0Ce3606eB47","eth:0xbeef088055857739C12CD3765F20b7679Def0f51"]
    }
```

```diff
    contract ResolverVerifier (eth:0xE80d96eB67c620b0708E1949fd2a79fdACa553aE) [zkmoney/v6/ResolverVerifier] {
    +++ description: UltraHonk verifier for the zk.money resolver circuit with a hardcoded verification key, generated by a newer Barretenberg than the v5 resolver verifier. The Resolver uses it to check that a resolver operator's answer matches the user's registered keys and L2 address.
      values.$bytecodeAddresses:
+        ["eth:0x53a5471615868c8C82595ed1EEA2bb66e4beCF82","eth:0xC4b631c02Aa134D83237D798aF501B3389e0ebAe"]
    }
```

```diff
    contract UnprocessedDepositRefundVerifier (eth:0xF15780eB45c49a7cB4FB0BF178D3DaF0F1D68c8a) [zkmoney/v6/UnprocessedDepositRefundVerifier] {
    +++ description: UltraHonk verifier for refunds of deposits that never reached Aztec before the zk.money portal froze. Its verification key is immutable.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract RegistrationController (eth:0xf456283cb012617053cb6D5bA699B1Fac7152eAB) [zkmoney/v6/RegistrationControllerByFactory] {
    +++ description: Completes paid name registrations called by registration addresses of allowlisted factories: checks the fee and the minimum deposit, claims the name and writes the user record. It has no owner. The NameRegistry owner allowlists the factories.
      values.$bytecodeAddresses:
+        ["eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a","eth:0xf456283cb012617053cb6D5bA699B1Fac7152eAB"]
    }
```

```diff
    contract PlainWithdrawalExecutor_sUSDS (eth:0xF4e5723fadccb2c809109F434e3398c68a8662D0) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      values.$bytecodeAddresses:
+        ["eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8","eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD","eth:0xdF60c79657B15077a66381Be2236208f0440d420"]
    }
```

```diff
    contract SkyWithdrawalExecutor (eth:0xFE0B2B24cca52D1680103E258985A5aCA33742d5) [zkmoney/SkyWithdrawalExecutor] {
    +++ description: Payout contract for sUSDS withdrawals and refunds. Only the PORTAL can execute a payout. It normally redeems sUSDS into USDS and converts USDS to DAI before paying the committed recipient and relayer tip. The recipient can complete an ordinary withdrawal in sUSDS shares through withdrawInShares, bypassing redemption.
      values.$bytecodeAddresses:
+        ["eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8","eth:0x3225737a9Bbb6473CB4a45b7244ACa2BeFdB276A","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD","eth:0xaCB0900f218D5c4d0590dC82bab0FdFaA2459f35","eth:0xdC035D45d973E3EC169d2276DDab16f1e407384F"]
    }
```

```diff
    contract DepositSIPA (eth:0xfF7F1a6356f5d2D801837a1F562dD1667d8509Aa) [zkmoney/v6/DepositSIPA] {
    +++ description: Implementation of zk.money deposit addresses. Anyone can sweep a funded clone, which swaps USDC or USDT to DAI (newer implementations also wrap ETH and swap cbBTC to WBTC), pays the fees its ForwardingTable lists and deposits the rest into the portal that table names for the token, for the recipient fixed in the clone's address. The recipient's account can recover any funds from the clone.
      values.$bytecodeAddresses:
+        ["eth:0x001D88C87593a4E7D8A11787609C51063728fd0B","eth:0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599","eth:0x66a9893cC07D91D95644AEDD05D03f95e1dBA8Af","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xCBb7c0000ab88B473B1F5afd9ef808440eED33be","eth:0xCEC2AB6BEDBf11AF9faCfB78d96DDC0d63683f54","eth:0xDAc17f958d2ee523a2206206994597C13d831eC6","eth:0xEeeeeeeEEEeEEeeEEeeEEeEEEEEeeEEEeeEeEeed","eth:0xa0b86991c6218B36C1d19d4a2E9EB0Ce3606eB47","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7","eth:0xf6e72Db5454dd049d0788e411b06CfAF16853042","eth:0xfF7F1a6356f5d2D801837a1F562dD1667d8509Aa"]
    }
```

```diff
    contract LegacyForwardingTable (eth:0xFf839a8Be7c90c804F42563f352324cEBcDfe41C) [zkmoney/v6/ForwardingTable] {
    +++ description: Routing table of zk.money deposit addresses. For each listed token it names the portal that deposit addresses using this table sweep into, and per intent the fee for the beneficiary and the tip for the sweeper. Rows and intents can only be added, never changed or removed.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x3d3b86d718615dd7fab2a3071fcd7854b634cacf

# Diff at Thu, 10 Dec 2026 11:10:42 GMT:

- id: 0514c6de
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c644d01f634609826b2d30d8b1a769402f764b1c block: 1796203603
- current timestamp: 1796898980

## Description

Names and deposit addresses run on a new stack. NameRegistry and ENS zk.money point to a new Resolver and RegistrationController, and deposit, registration and add-passkey addresses come from three ownerless factories, each with one immutable implementation. Their new ForwardingTable keys fees by factory and adds a beneficiary fee to sUSDS and steakUSDC deposits. Its beneficiary, which also receives registration fees, and the new PlainWithdrawalExecutors pay into a TokenJar whose balances anyone can take by paying AZTEC worth $50 into the FeePool that funds Aztec fees. The replaced SIPAFactory, its implementations and table remain, since their deposit addresses still sweep.

## Watched changes

```diff
    contract StablecoinWithdrawalExecutor (eth:0x13010e90e7F565f3b8244dc7D742D36215F75937) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      name:
+        "StablecoinWithdrawalExecutor"
      template:
+        "zkmoney/v6/StablecoinWithdrawalExecutor"
      sourceHashes:
+        ["0x555ba4da47b09e95d431afc282a6e44f675dce5a3219350277df3d4ea8bf612b"]
      description:
+        "Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for."
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1796835119
      sinceBlock:
+        26593934
      values:
+        {"$immutable":true,"$precompiles":["ecrecover"],"ASSET":"eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","BENEFICIARY":"eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","FEE":"100000000000000000","MAX_DAI_FOR_GAS":"50000000000000000000","PORTAL":"eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042","PRICE_FEED":"eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","ROUTE_DAI":2,"ROUTE_USDC":0,"ROUTE_USDT":1}
      fieldMeta:
+        {"FEE":{"description":"Fee in ASSET (wei) taken from each ordinary withdrawal."}}
      implementationNames:
+        {"eth:0x13010e90e7F565f3b8244dc7D742D36215F75937":"StablecoinWithdrawalExecutor"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract StablecoinWithdrawalExecutor_steakUSDC (eth:0x36988Cca06290292485D8Ce52b8b55E30de99Ff3) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/v6/StablecoinWithdrawalExecutor"
      sourceHashes:
+        ["0x555ba4da47b09e95d431afc282a6e44f675dce5a3219350277df3d4ea8bf612b"]
      description:
+        "Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for."
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1796835119
      sinceBlock:
+        26593934
      values:
+        {"$immutable":true,"$precompiles":["ecrecover"],"ASSET":"eth:0xbeef088055857739C12CD3765F20b7679Def0f51","BENEFICIARY":"eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","FEE":"100000000000000000","MAX_DAI_FOR_GAS":"50000000000000000000","PORTAL":"eth:0x4a29C4b0ED569621f0B38Aa2EF7633A950207bDf","PRICE_FEED":"eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","ROUTE_DAI":2,"ROUTE_USDC":0,"ROUTE_USDT":1}
      fieldMeta:
+        {"FEE":{"description":"Fee in ASSET (wei) taken from each ordinary withdrawal."}}
      implementationNames:
+        {"eth:0x36988Cca06290292485D8Ce52b8b55E30de99Ff3":"StablecoinWithdrawalExecutor"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract DepositSubsidy (eth:0x3bE0A2FFfD04E7331e5a585e886707f82DF1a088) [zkmoney/v6/DepositSubsidy] {
    +++ description: Pays relayers that sweep zk.money deposit addresses into the PORTAL through the EXECUTOR a subsidy in TOKEN from its own balance, priced by gas and the Chainlink ETH/USD feed. It holds operator funds only, never deposits.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/v6/DepositSubsidy"
      sourceHashes:
+        ["0xcc7d5cb7068310fa06af2a61edcd990b595b41ba3dcf81090bbb81fd11b9b287"]
      description:
+        "Pays relayers that sweep zk.money deposit addresses into the PORTAL through the EXECUTOR a subsidy in TOKEN from its own balance, priced by gas and the Chainlink ETH/USD feed. It holds operator funds only, never deposits."
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1796315651
      sinceBlock:
+        26550839
      values:
+        {"_$depositConfig":{"targetRelayerProfit":"100000000000000000","maxSubsidyPerOperation":"12000000000000000000","minCreditedAmount":"1000000000000000000"},"$immutable":true,"CLEARED_SLOT_REFUND":4800,"EXECUTOR":"eth:0x5ecE3b4EBE7137b1b6f92406dE17d9816D585c1c","EXECUTOR_PATH_GAS":32500,"FEED_DECIMALS":8,"FRESH_BALANCE_GAS":17100,"owner":"eth:0x8c5EE3f90cA6D24eD2e2c1817f0caEE89e521601","PORTAL":"eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042","PRICE_FEED":"eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","RESTORED_SLOT_REFUND":2800,"RESTORED_ZERO_SLOT_REFUND":19900,"SWEEP_GAS_DEPLOY_ALLOWANCE":60000,"SWEEP_GAS_SWAP_USDC_HOP":68000,"SWEEP_GAS_SWAP_USDT_HOP":136000,"sweepGasCeilings":{"eth:0x39d79fBA684ee93DD2B416eA3f919709ef6C79BC":{"sipaFactory":"eth:0x39d79fBA684ee93DD2B416eA3f919709ef6C79BC","gas":0},"eth:0x66e270bC4ED9c742dBf95BF5cE1aB3e868dDe4cc":{"sipaFactory":"eth:0x66e270bC4ED9c742dBf95BF5cE1aB3e868dDe4cc","gas":855000},"eth:0xCEC2AB6BEDBf11AF9faCfB78d96DDC0d63683f54":{"sipaFactory":"eth:0xCEC2AB6BEDBf11AF9faCfB78d96DDC0d63683f54","gas":278000}},"TOKEN":"eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","TOKEN_DECIMALS":18,"TX_INTRINSIC_GAS":21000}
      fieldMeta:
+        {"_$depositConfig":{"description":"Target relayer profit, maximum subsidy per sweep and minimum credited amount for a subsidy, in TOKEN wei."},"sweepGasCeilings":{"description":"Deposit address factories whose sweeps the subsidy pays, with the gas each sweep may claim."}}
      implementationNames:
+        {"eth:0x3bE0A2FFfD04E7331e5a585e886707f82DF1a088":"DepositSubsidy"}
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
-   Status: DELETED
    contract Resolver (eth:0x3dc71762063D7b87b3F79b3B98E03F0051b00A6e) [zkmoney/Resolver]
    +++ description: ENS resolver for zk.money names. It returns a deposit address derived from a resolver operator's answer, which must come with a zk proof that it matches the user's registered keys and L2 address in the AccountMetadataRegistry.
```

```diff
    contract DepositSubsidy_sUSDS (eth:0x51EBFD028D05398eA8Af6EdF90B3af435b49C286) [zkmoney/v6/DepositSubsidy] {
    +++ description: Pays relayers that sweep zk.money deposit addresses into the PORTAL through the EXECUTOR a subsidy in TOKEN from its own balance, priced by gas and the Chainlink ETH/USD feed. It holds operator funds only, never deposits.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/v6/DepositSubsidy"
      sourceHashes:
+        ["0xcc7d5cb7068310fa06af2a61edcd990b595b41ba3dcf81090bbb81fd11b9b287"]
      description:
+        "Pays relayers that sweep zk.money deposit addresses into the PORTAL through the EXECUTOR a subsidy in TOKEN from its own balance, priced by gas and the Chainlink ETH/USD feed. It holds operator funds only, never deposits."
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1796315651
      sinceBlock:
+        26550839
      values:
+        {"_$depositConfig":{"targetRelayerProfit":"100000000000000000","maxSubsidyPerOperation":"12000000000000000000","minCreditedAmount":"1000000000000000000"},"$immutable":true,"CLEARED_SLOT_REFUND":4800,"EXECUTOR":"eth:0x5ecE3b4EBE7137b1b6f92406dE17d9816D585c1c","EXECUTOR_PATH_GAS":32500,"FEED_DECIMALS":8,"FRESH_BALANCE_GAS":17100,"owner":"eth:0x8c5EE3f90cA6D24eD2e2c1817f0caEE89e521601","PORTAL":"eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8","PRICE_FEED":"eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","RESTORED_SLOT_REFUND":2800,"RESTORED_ZERO_SLOT_REFUND":19900,"SWEEP_GAS_DEPLOY_ALLOWANCE":60000,"SWEEP_GAS_SWAP_USDC_HOP":68000,"SWEEP_GAS_SWAP_USDT_HOP":136000,"sweepGasCeilings":{"eth:0x39d79fBA684ee93DD2B416eA3f919709ef6C79BC":{"sipaFactory":"eth:0x39d79fBA684ee93DD2B416eA3f919709ef6C79BC","gas":0},"eth:0x66e270bC4ED9c742dBf95BF5cE1aB3e868dDe4cc":{"sipaFactory":"eth:0x66e270bC4ED9c742dBf95BF5cE1aB3e868dDe4cc","gas":855000},"eth:0xCEC2AB6BEDBf11AF9faCfB78d96DDC0d63683f54":{"sipaFactory":"eth:0xCEC2AB6BEDBf11AF9faCfB78d96DDC0d63683f54","gas":278000}},"TOKEN":"eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD","TOKEN_DECIMALS":18,"TX_INTRINSIC_GAS":21000}
      fieldMeta:
+        {"_$depositConfig":{"description":"Target relayer profit, maximum subsidy per sweep and minimum credited amount for a subsidy, in TOKEN wei."},"sweepGasCeilings":{"description":"Deposit address factories whose sweeps the subsidy pays, with the gas each sweep may claim."}}
      implementationNames:
+        {"eth:0x51EBFD028D05398eA8Af6EdF90B3af435b49C286":"DepositSubsidy"}
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract PlainWithdrawalExecutor_steakUSDC (eth:0x5773073834628C430276Da525aDf48D9CF657689) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/v6/PlainWithdrawalExecutor"
      sourceHashes:
+        ["0x557fd23f0fa02460a25d8aaf0bf6c04e809f799d3defe2fae4ddd084dee51e2a"]
      description:
+        "Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
      critical:
+        true
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1796835119
      sinceBlock:
+        26593934
      values:
+        {"$immutable":true,"ASSET":"eth:0xbeef088055857739C12CD3765F20b7679Def0f51","BENEFICIARY":"eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","FEE":"100000000000000000","PORTAL":"eth:0x4a29C4b0ED569621f0B38Aa2EF7633A950207bDf","SUBSIDY":"eth:0x809B50F34E245A93E4759E1aC4a2A366B8849C59"}
      fieldMeta:
+        {"FEE":{"description":"Fee in ASSET (wei) taken from each ordinary withdrawal."},"SUBSIDY":{"description":"Pays relayers of this executor's payouts from operator funds."}}
      implementationNames:
+        {"eth:0x5773073834628C430276Da525aDf48D9CF657689":"PlainWithdrawalExecutor"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    EOA (eth:0x8c5EE3f90cA6D24eD2e2c1817f0caEE89e521601) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x001D88C87593a4E7D8A11787609C51063728fd0B","description":"add rows for unlisted tokens, add fees for unlisted deposit address factories, and change the beneficiary of deposit-address and registration fees. A new row can route an unlisted token to any contract that reports that token as UNDERLYING and the table's ROLLUP_VERSION.","role":".owner"}
      receivedPermissions.1.role:
-        ".ensNodeOwner"
+        ".owner"
      receivedPermissions.1.description:
-        "replace this Resolver as the ENS resolver of zk.money names, which decides the addresses that payments to these names resolve to."
+        "change the subsidy settings and the sweep gas ceiling of each deposit address factory, and withdraw the subsidy's whole balance."
      receivedPermissions.1.from:
-        "eth:0x3dc71762063D7b87b3F79b3B98E03F0051b00A6e"
+        "eth:0x3bE0A2FFfD04E7331e5a585e886707f82DF1a088"
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x51EBFD028D05398eA8Af6EdF90B3af435b49C286","description":"change the subsidy settings and the sweep gas ceiling of each deposit address factory, and withdraw the subsidy's whole balance.","role":".owner"}
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0x97b4f759E24343B208DDC0CcE11eCa4114f9D1E2","description":"replace this Resolver as the ENS resolver of zk.money names, which decides the addresses that payments to these names resolve to.","role":".ensNodeOwner"}
      receivedPermissions.8:
+        {"permission":"interact","from":"eth:0xE57D6F3aaf05087Fb66aCFC3B5682Be54599d088","description":"change the subsidy settings and the sweep gas ceiling of each deposit address factory, and withdraw the subsidy's whole balance.","role":".owner"}
      receivedPermissions.9:
+        {"permission":"interact","from":"eth:0xf456283cb012617053cb6D5bA699B1Fac7152eAB","description":"allowlist or remove registration address factories. Addresses of an allowlisted factory, with any code, can register names that the domain owner authorized.","role":".registryOwner"}
    }
```

```diff
    contract PlainWithdrawalExecutor (eth:0x91446a27F07441677503CcE9e09FD052Eb404241) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      name:
+        "PlainWithdrawalExecutor"
      template:
+        "zkmoney/v6/PlainWithdrawalExecutor"
      sourceHashes:
+        ["0x557fd23f0fa02460a25d8aaf0bf6c04e809f799d3defe2fae4ddd084dee51e2a"]
      description:
+        "Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
      critical:
+        true
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1796835119
      sinceBlock:
+        26593934
      values:
+        {"$immutable":true,"ASSET":"eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","BENEFICIARY":"eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","FEE":"100000000000000000","PORTAL":"eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042","SUBSIDY":"eth:0x3b79392F26797A03D8AA44d2740C7544F7adaBD2"}
      fieldMeta:
+        {"FEE":{"description":"Fee in ASSET (wei) taken from each ordinary withdrawal."},"SUBSIDY":{"description":"Pays relayers of this executor's payouts from operator funds."}}
      implementationNames:
+        {"eth:0x91446a27F07441677503CcE9e09FD052Eb404241":"PlainWithdrawalExecutor"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract NameRegistry (eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a) [zkmoney/NameRegistry] {
    +++ description: Registry of zk.money names. It points to the RegistrationController and the AccountMetadataRegistry, which together decide where payments to a zk.money name resolve to.
+++ severity: HIGH
      values.registrationController:
-        "eth:0xeC4DDC3B27fFfc9593eE63085CbF05BfFAB6be37"
+        "eth:0xf456283cb012617053cb6D5bA699B1Fac7152eAB"
+++ severity: HIGH
      values.resolver:
-        "eth:0x3dc71762063D7b87b3F79b3B98E03F0051b00A6e"
+        "eth:0x97b4f759E24343B208DDC0CcE11eCa4114f9D1E2"
    }
```

```diff
    contract StablecoinWithdrawalExecutor_sUSDS (eth:0xD9a52180cf5f0F8378Df03bb7Bb54d23413CA2B5) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/v6/StablecoinWithdrawalExecutor"
      sourceHashes:
+        ["0x555ba4da47b09e95d431afc282a6e44f675dce5a3219350277df3d4ea8bf612b"]
      description:
+        "Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for."
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1796835119
      sinceBlock:
+        26593934
      values:
+        {"$immutable":true,"$precompiles":["ecrecover"],"ASSET":"eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD","BENEFICIARY":"eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","FEE":"100000000000000000","MAX_DAI_FOR_GAS":"50000000000000000000","PORTAL":"eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8","PRICE_FEED":"eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","ROUTE_DAI":2,"ROUTE_USDC":0,"ROUTE_USDT":1}
      fieldMeta:
+        {"FEE":{"description":"Fee in ASSET (wei) taken from each ordinary withdrawal."}}
      implementationNames:
+        {"eth:0xD9a52180cf5f0F8378Df03bb7Bb54d23413CA2B5":"StablecoinWithdrawalExecutor"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract AccountMetadataRegistry (eth:0xDA79Bae4485c40291363D885Aae5B543d2D0Efa9) [zkmoney/AccountMetadataRegistry] {
    +++ description: Stores user records (Aztec L2 address, keys, chosen resolver operator) and resolver operator entries. User records can be written by the user or by the RegistrationController. Anyone can register as a resolver operator.
      values.resolverOperators.eth:0x4748f1359c4dFf0cfB7A36968C05cc314016b664.3:
-        "eth:0x4cb0082B40d3CeE3Cf5237282d34B51129FF49Bd"
+        "eth:0x001D88C87593a4E7D8A11787609C51063728fd0B"
    }
```

```diff
    contract DepositSubsidy_steakUSDC (eth:0xE57D6F3aaf05087Fb66aCFC3B5682Be54599d088) [zkmoney/v6/DepositSubsidy] {
    +++ description: Pays relayers that sweep zk.money deposit addresses into the PORTAL through the EXECUTOR a subsidy in TOKEN from its own balance, priced by gas and the Chainlink ETH/USD feed. It holds operator funds only, never deposits.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/v6/DepositSubsidy"
      sourceHashes:
+        ["0xcc7d5cb7068310fa06af2a61edcd990b595b41ba3dcf81090bbb81fd11b9b287"]
      description:
+        "Pays relayers that sweep zk.money deposit addresses into the PORTAL through the EXECUTOR a subsidy in TOKEN from its own balance, priced by gas and the Chainlink ETH/USD feed. It holds operator funds only, never deposits."
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1796315651
      sinceBlock:
+        26550839
      values:
+        {"_$depositConfig":{"targetRelayerProfit":"160000000000000000","maxSubsidyPerOperation":"12000000000000000000","minCreditedAmount":"1000000000000000000"},"$immutable":true,"CLEARED_SLOT_REFUND":4800,"EXECUTOR":"eth:0x5ecE3b4EBE7137b1b6f92406dE17d9816D585c1c","EXECUTOR_PATH_GAS":32500,"FEED_DECIMALS":8,"FRESH_BALANCE_GAS":17100,"owner":"eth:0x8c5EE3f90cA6D24eD2e2c1817f0caEE89e521601","PORTAL":"eth:0x4a29C4b0ED569621f0B38Aa2EF7633A950207bDf","PRICE_FEED":"eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","RESTORED_SLOT_REFUND":2800,"RESTORED_ZERO_SLOT_REFUND":19900,"SWEEP_GAS_DEPLOY_ALLOWANCE":60000,"SWEEP_GAS_SWAP_USDC_HOP":68000,"SWEEP_GAS_SWAP_USDT_HOP":136000,"sweepGasCeilings":{"eth:0x39d79fBA684ee93DD2B416eA3f919709ef6C79BC":{"sipaFactory":"eth:0x39d79fBA684ee93DD2B416eA3f919709ef6C79BC","gas":0},"eth:0x66e270bC4ED9c742dBf95BF5cE1aB3e868dDe4cc":{"sipaFactory":"eth:0x66e270bC4ED9c742dBf95BF5cE1aB3e868dDe4cc","gas":855000},"eth:0xCEC2AB6BEDBf11AF9faCfB78d96DDC0d63683f54":{"sipaFactory":"eth:0xCEC2AB6BEDBf11AF9faCfB78d96DDC0d63683f54","gas":278000}},"TOKEN":"eth:0xbeef088055857739C12CD3765F20b7679Def0f51","TOKEN_DECIMALS":18,"TX_INTRINSIC_GAS":21000}
      fieldMeta:
+        {"_$depositConfig":{"description":"Target relayer profit, maximum subsidy per sweep and minimum credited amount for a subsidy, in TOKEN wei."},"sweepGasCeilings":{"description":"Deposit address factories whose sweeps the subsidy pays, with the gas each sweep may claim."}}
      implementationNames:
+        {"eth:0xE57D6F3aaf05087Fb66aCFC3B5682Be54599d088":"DepositSubsidy"}
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
-   Status: DELETED
    contract RegistrationController (eth:0xeC4DDC3B27fFfc9593eE63085CbF05BfFAB6be37) [zkmoney/v6/RegistrationController]
    +++ description: Completes paid name registrations from blessed registration addresses: deploys the user's L1 account, claims the name, writes the user record, optionally announces the name on Aztec through the NAME_PORTAL, and installs the user's first passkey. Fees above the relayer fee go to an allowlisted beneficiary.
```

```diff
    EOA (eth:0xF20076E445e159B17fF3aaAAC567dc4b2e45FB8c) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x531e145176Ffc4bA2c7Ef12f4Ce1bb75AEE88c2C","description":"list new spenders, each with its own rate cap, reserve and expiry, which can then pull the pooled AZTEC.","role":".owner"}
    }
```

```diff
    contract PlainWithdrawalExecutor_sUSDS (eth:0xF4e5723fadccb2c809109F434e3398c68a8662D0) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/v6/PlainWithdrawalExecutor"
      sourceHashes:
+        ["0x557fd23f0fa02460a25d8aaf0bf6c04e809f799d3defe2fae4ddd084dee51e2a"]
      description:
+        "Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
      critical:
+        true
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1796835119
      sinceBlock:
+        26593934
      values:
+        {"$immutable":true,"ASSET":"eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD","BENEFICIARY":"eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8","FEE":"100000000000000000","PORTAL":"eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8","SUBSIDY":"eth:0xdF60c79657B15077a66381Be2236208f0440d420"}
      fieldMeta:
+        {"FEE":{"description":"Fee in ASSET (wei) taken from each ordinary withdrawal."},"SUBSIDY":{"description":"Pays relayers of this executor's payouts from operator funds."}}
      implementationNames:
+        {"eth:0xF4e5723fadccb2c809109F434e3398c68a8662D0":"PlainWithdrawalExecutor"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
+   Status: CREATED
    contract ForwardingTable (eth:0x001D88C87593a4E7D8A11787609C51063728fd0B) [zkmoney/v6/ForwardingTableByFactory]
    +++ description: Routing table of zk.money deposit addresses. For each listed token it names the portal that deposit addresses using this table sweep into, and per deposit address factory the fee for the beneficiary and the tip for the sweeper. The beneficiary also receives each registration fee minus the tip. Rows and factory fees can only be added, never changed or removed.
```

```diff
+   Status: CREATED
    contract RegistrationSIPA (eth:0x1cd084Cf20F87693FdC3f662544148d751487377) [zkmoney/v6/RegistrationSIPA]
    +++ description: Implementation of zk.money registration addresses. Sweeping a funded clone registers the name through the current RegistrationController of the NameRegistry, pays the committed and listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
```

```diff
+   Status: CREATED
    contract AddPasskeySIPAFactory (eth:0x39d79fBA684ee93DD2B416eA3f919709ef6C79BC) [zkmoney/v6/SIPAFactoryByType]
    +++ description: Deploys zk.money deposit addresses (SIPAs) of one type as deterministic clones of IMPLEMENTATION, which its constructor deployed and which routes through FORWARDING_TABLE. Both are immutable and the factory has no owner, so the code of its deposit addresses never changes.
```

```diff
+   Status: CREATED
    contract FeePool (eth:0x531e145176Ffc4bA2c7Ef12f4Ce1bb75AEE88c2C) [zkmoney/v6/FeePool]
    +++ description: Holds the AZTEC that fee releases pay and lets listed spenders pull it within a rate cap until their expiry. A spender's reserve is protected from spenders listed later.
```

```diff
+   Status: CREATED
    contract OperationExecutor (eth:0x5ecE3b4EBE7137b1b6f92406dE17d9816D585c1c) [zkmoney/OperationExecutor]
    +++ description: Permissionless helper that executes a call and forwards the resulting token payout to the caller. Used by finalizers to collect fees and subsidies.
```

```diff
+   Status: CREATED
    contract TokenJar (eth:0x65b63F30380bcCB1B9bA8594e71DCB32A2A0B8F8) [zkmoney/v6/TokenJar]
    +++ description: Collects zk.money's fees in any token. Only the releaser can move them out.
```

```diff
+   Status: CREATED
    contract RegistrationSIPAFactory (eth:0x66e270bC4ED9c742dBf95BF5cE1aB3e868dDe4cc) [zkmoney/v6/SIPAFactoryByType]
    +++ description: Deploys zk.money deposit addresses (SIPAs) of one type as deterministic clones of IMPLEMENTATION, which its constructor deployed and which routes through FORWARDING_TABLE. Both are immutable and the factory has no owner, so the code of its deposit addresses never changes.
```

```diff
+   Status: CREATED
    contract Resolver (eth:0x97b4f759E24343B208DDC0CcE11eCa4114f9D1E2) [zkmoney/Resolver]
    +++ description: ENS resolver for zk.money names. It returns a deposit address derived from a resolver operator's answer, which must come with a zk proof that it matches the user's registered keys and L2 address in the AccountMetadataRegistry.
```

```diff
+   Status: CREATED
    contract ExchangeReleaser (eth:0x997498659ec4363BBbe7F2eae07CdC21CC146D39) [zkmoney/v6/ExchangeReleaser]
    +++ description: Releaser of the TOKEN_JAR. Anyone can take up to maxReleaseLength of the jar's token balances by paying threshold of the resource token to resourceRecipient, plus the protocol fee that Uniswap's FEE_CONTROLLER sets (at most 10% of threshold).
```

```diff
+   Status: CREATED
    contract FPCFunderFeePool (eth:0xBcF4EEE4193449C877E7Ce2e0B029BBC31c4501D) [zkmoney/v6/FPCFunderFeePool]
    +++ description: Spender of the FEE_POOL. Anyone can make it pull AZTEC from the pool and bridge it as Fee Juice to the zk.money fee-paying contract on Aztec (L2_BENEFICIARY), which pays L2 fees for users.
```

```diff
+   Status: CREATED
    contract DepositSIPAFactory (eth:0xCEC2AB6BEDBf11AF9faCfB78d96DDC0d63683f54) [zkmoney/v6/SIPAFactoryByType]
    +++ description: Deploys zk.money deposit addresses (SIPAs) of one type as deterministic clones of IMPLEMENTATION, which its constructor deployed and which routes through FORWARDING_TABLE. Both are immutable and the factory has no owner, so the code of its deposit addresses never changes.
```

```diff
+   Status: CREATED
    contract AddPasskeySIPA (eth:0xd52D9A0aCdA8971eea8dA24bB78770d4b9b06a0b) [zkmoney/v6/AddPasskeySIPA]
    +++ description: Implementation of zk.money addresses that add a passkey to a user's L1 account. Sweeping a funded clone swaps USDC or USDT to DAI and runs the account operation fixed in the clone's address through the ERC-4337 EntryPoint, signed by the account's current keys: it adds the passkey, writes the user record and announces the account on Aztec through the NAME_PORTAL. It then pays the listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
```

```diff
+   Status: CREATED
    contract TokenJarThresholdSetter (eth:0xd8dAD38BAc0800DA621AD3585577B1382491443D) [zkmoney/v6/TokenJarThresholdSetter]
    +++ description: Config setter of the fee releaser, without an owner. Anyone can set the release threshold to the amount of AZTEC worth TARGET_USD, priced from the Aztec rollup's fee asset price and Chainlink's ETH/USD feed, paid to RECIPIENT. Without a fresh price, or once the rollup is no longer canonical, it closes releases.
```

```diff
+   Status: CREATED
    contract RegistrationController (eth:0xf456283cb012617053cb6D5bA699B1Fac7152eAB) [zkmoney/v6/RegistrationControllerByFactory]
    +++ description: Completes paid name registrations called by registration addresses of allowlisted factories: checks the fee and the minimum deposit, claims the name and writes the user record. It has no owner. The NameRegistry owner allowlists the factories.
```

```diff
+   Status: CREATED
    contract DepositSIPA (eth:0xfF7F1a6356f5d2D801837a1F562dD1667d8509Aa) [zkmoney/v6/DepositSIPA]
    +++ description: Implementation of zk.money deposit addresses. Anyone can sweep a funded clone, which swaps USDC or USDT to DAI (newer implementations also wrap ETH and swap cbBTC to WBTC), pays the fees its ForwardingTable lists and deposits the rest into the portal that table names for the token, for the recipient fixed in the clone's address. The recipient's account can recover any funds from the clone.
```

## Source code changes

```diff
.../projects/zkmoneyv6/.flat/AddPasskeySIPA.sol    | 12789 ++++++++++++++++++
 .../zkmoneyv6/.flat/AddPasskeySIPAFactory.sol      | 12871 ++++++++++++++++++
 .../src/projects/zkmoneyv6/.flat/DepositSIPA.sol   |  4675 +++++++
 .../zkmoneyv6/.flat/DepositSIPAFactory.sol         |  4752 +++++++
 .../projects/zkmoneyv6/.flat/DepositSubsidy.sol    |  4962 +++++++
 .../zkmoneyv6/.flat/DepositSubsidy_sUSDS.sol       |  4962 +++++++
 .../zkmoneyv6/.flat/DepositSubsidy_steakUSDC.sol   |  4962 +++++++
 .../projects/zkmoneyv6/.flat/ExchangeReleaser.sol  |   952 ++
 .../projects/zkmoneyv6/.flat/FPCFunderFeePool.sol  |  1587 +++
 .../src/projects/zkmoneyv6/.flat/FeePool.sol       |  2962 +++++
 .../projects/zkmoneyv6/.flat/ForwardingTable.sol   |  2194 ++++
 .../projects/zkmoneyv6/.flat/OperationExecutor.sol |  3227 +++++
 .../zkmoneyv6/.flat/PlainWithdrawalExecutor.sol    |  4458 +++++++
 .../.flat/PlainWithdrawalExecutor_sUSDS.sol        |  4458 +++++++
 .../.flat/PlainWithdrawalExecutor_steakUSDC.sol    |  4458 +++++++
 .../RegistrationController.sol                     |  8810 +++----------
 .../projects/zkmoneyv6/.flat/RegistrationSIPA.sol  | 12832 ++++++++++++++++++
 .../zkmoneyv6/.flat/RegistrationSIPAFactory.sol    | 12914 +++++++++++++++++++
 .../{.flat@1796203603 => .flat}/Resolver.sol       |  1061 +-
 .../.flat/StablecoinWithdrawalExecutor.sol         |  8263 ++++++++++++
 .../.flat/StablecoinWithdrawalExecutor_sUSDS.sol   |  8263 ++++++++++++
 .../StablecoinWithdrawalExecutor_steakUSDC.sol     |  8263 ++++++++++++
 .../src/projects/zkmoneyv6/.flat/TokenJar.sol      |   422 +
 .../zkmoneyv6/.flat/TokenJarThresholdSetter.sol    |  3417 +++++
 24 files changed, 130697 insertions(+), 7817 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796203603 (main branch discovery), not current.

```diff
    contract PreviousRegistrationSIPA (eth:0x0dfaF0E5521CB1aEFfcA4458888e39374095eF93) [zkmoney/v6/RegistrationSIPA] {
    +++ description: Implementation of zk.money registration addresses. Sweeping a funded clone registers the name through the current RegistrationController of the NameRegistry, pays the committed and listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
      name:
-        "RegistrationSIPA"
+        "PreviousRegistrationSIPA"
    }
```

```diff
-   Status: DELETED
    contract StablecoinWithdrawalExecutor_sUSDS (eth:0x0E577Df99C43f258D38460b68326B002178B8369) [zkmoney/v6/StablecoinWithdrawalExecutor]
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
```

```diff
    contract LegacySIPAFactory (eth:0x186C20F0F294378E1DecA7419c667e44c73E992C) [zkmoney/v6/SIPAFactory] {
    +++ description: Deploys zk.money deposit addresses (SIPAs) as deterministic clones. A clone counts as blessed when its implementation was blessed and its ForwardingTable approved. Each clone's code and table are fixed in its address. New clones take the current implementation for their intent.
      description:
-        "Deploys zk.money deposit addresses (SIPAs) as deterministic clones. A clone counts as blessed when its implementation was blessed and its ForwardingTable approved. Each clone's code and table are fixed in its address. New deposit addresses, from the wallet or the Resolver, clone the current implementation for their intent."
+        "Deploys zk.money deposit addresses (SIPAs) as deterministic clones. A clone counts as blessed when its implementation was blessed and its ForwardingTable approved. Each clone's code and table are fixed in its address. New clones take the current implementation for their intent."
    }
```

```diff
    contract PreviousAddPasskeySIPA (eth:0x1890474918E04447B0aB718fFE60DF749d953DC4) [zkmoney/v6/AddPasskeySIPA] {
    +++ description: Implementation of zk.money addresses that add a passkey to a user's L1 account. Sweeping a funded clone swaps USDC or USDT to DAI and runs the account operation fixed in the clone's address through the ERC-4337 EntryPoint, signed by the account's current keys: it adds the passkey, writes the user record and announces the account on Aztec through the NAME_PORTAL. It then pays the listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
      name:
-        "AddPasskeySIPA"
+        "PreviousAddPasskeySIPA"
    }
```

```diff
    contract PreviousForwardingTable (eth:0x4cb0082B40d3CeE3Cf5237282d34B51129FF49Bd) [zkmoney/v6/ForwardingTable] {
    +++ description: Routing table of zk.money deposit addresses. For each listed token it names the portal that deposit addresses using this table sweep into, and per intent the fee for the beneficiary and the tip for the sweeper. Rows and intents can only be added, never changed or removed.
      name:
-        "ForwardingTable"
+        "PreviousForwardingTable"
    }
```

```diff
    contract PreviousSIPAFactory (eth:0x532eDc4A4113602c18029d80d9770d959c52AEd7) [zkmoney/v6/SIPAFactory] {
    +++ description: Deploys zk.money deposit addresses (SIPAs) as deterministic clones. A clone counts as blessed when its implementation was blessed and its ForwardingTable approved. Each clone's code and table are fixed in its address. New clones take the current implementation for their intent.
      name:
-        "SIPAFactory"
+        "PreviousSIPAFactory"
      description:
-        "Deploys zk.money deposit addresses (SIPAs) as deterministic clones. A clone counts as blessed when its implementation was blessed and its ForwardingTable approved. Each clone's code and table are fixed in its address. New deposit addresses, from the wallet or the Resolver, clone the current implementation for their intent."
+        "Deploys zk.money deposit addresses (SIPAs) as deterministic clones. A clone counts as blessed when its implementation was blessed and its ForwardingTable approved. Each clone's code and table are fixed in its address. New clones take the current implementation for their intent."
    }
```

```diff
-   Status: DELETED
    contract OperationExecutor (eth:0x5ecE3b4EBE7137b1b6f92406dE17d9816D585c1c) [zkmoney/OperationExecutor]
    +++ description: Permissionless helper that executes a call and forwards the resulting token payout to the caller. Used by finalizers to collect fees and subsidies.
```

```diff
    contract PreviousStablecoinWithdrawalExecutor (eth:0x7929694e5353ebE5908305aD680Dd600B08a99Ff) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      name:
-        "StablecoinWithdrawalExecutor"
+        "PreviousStablecoinWithdrawalExecutor"
    }
```

```diff
    contract PreviousPlainWithdrawalExecutor (eth:0x7C8c2147d1BB8B83e0a0501097372de170eE702a) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      name:
-        "PlainWithdrawalExecutor"
+        "PreviousPlainWithdrawalExecutor"
    }
```

```diff
    EOA (eth:0x8c5EE3f90cA6D24eD2e2c1817f0caEE89e521601) {
    +++ description: None
      receivedPermissions.4.description:
-        "replace the RegistrationController and the AccountMetadataRegistry, and change the domainOwner. A new RegistrationController can reassign names and rewrite any user record, and a new AccountMetadataRegistry decides where future payments to zk.money names resolve to."
+        "replace the RegistrationController, the AccountMetadataRegistry and the resolver, and change the domainOwner. A new RegistrationController can reassign names and rewrite any user record, and a new AccountMetadataRegistry or resolver decides where future payments to zk.money names resolve to."
    }
```

```diff
-   Status: DELETED
    contract StablecoinWithdrawalExecutor_steakUSDC (eth:0xA72bdcBE8901101f26D764698Ae120D0aE580d67) [zkmoney/v6/StablecoinWithdrawalExecutor]
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
```

```diff
    contract LegacyDepositSIPA (eth:0xBFe3dE3C4466cbC5803A756847208c69B3BAe401) [zkmoney/v6/DepositSIPA] {
    +++ description: Implementation of zk.money deposit addresses. Anyone can sweep a funded clone, which swaps USDC or USDT to DAI (newer implementations also wrap ETH and swap cbBTC to WBTC), pays the fees its ForwardingTable lists and deposits the rest into the portal that table names for the token, for the recipient fixed in the clone's address. The recipient's account can recover any funds from the clone.
      description:
-        "Implementation of zk.money deposit addresses. Anyone can sweep a funded clone, which swaps USDC or USDT to DAI, pays the fees its ForwardingTable lists and deposits the rest into the portal that table names for the token, for the recipient fixed in the clone's address. The recipient's account can recover any funds from the clone."
+        "Implementation of zk.money deposit addresses. Anyone can sweep a funded clone, which swaps USDC or USDT to DAI (newer implementations also wrap ETH and swap cbBTC to WBTC), pays the fees its ForwardingTable lists and deposits the rest into the portal that table names for the token, for the recipient fixed in the clone's address. The recipient's account can recover any funds from the clone."
    }
```

```diff
-   Status: DELETED
    contract PlainWithdrawalExecutor_steakUSDC (eth:0xc1Db06e5B9096ab71dF8F461D3DD08CD8438f698) [zkmoney/v6/PlainWithdrawalExecutor]
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
```

```diff
    contract PreviousDepositSIPA (eth:0xCf6B670FEbDf61C4b52c30a9958631161d7294FE) [zkmoney/v6/DepositSIPA] {
    +++ description: Implementation of zk.money deposit addresses. Anyone can sweep a funded clone, which swaps USDC or USDT to DAI (newer implementations also wrap ETH and swap cbBTC to WBTC), pays the fees its ForwardingTable lists and deposits the rest into the portal that table names for the token, for the recipient fixed in the clone's address. The recipient's account can recover any funds from the clone.
      name:
-        "DepositSIPA"
+        "PreviousDepositSIPA"
      description:
-        "Implementation of zk.money deposit addresses. Anyone can sweep a funded clone, which swaps USDC or USDT to DAI, pays the fees its ForwardingTable lists and deposits the rest into the portal that table names for the token, for the recipient fixed in the clone's address. The recipient's account can recover any funds from the clone."
+        "Implementation of zk.money deposit addresses. Anyone can sweep a funded clone, which swaps USDC or USDT to DAI (newer implementations also wrap ETH and swap cbBTC to WBTC), pays the fees its ForwardingTable lists and deposits the rest into the portal that table names for the token, for the recipient fixed in the clone's address. The recipient's account can recover any funds from the clone."
    }
```

```diff
-   Status: DELETED
    contract PlainWithdrawalExecutor_sUSDS (eth:0xd0D8E5C5B128ea7e5f2d461Afd6C669BC0877dF8) [zkmoney/v6/PlainWithdrawalExecutor]
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
```

Generated with discovered.json: 0xb6a6250e7ba2d964fef56fdde05f6ff2ba846cc7

# Diff at Mon, 07 Dec 2026 10:12:34 GMT:

- id: 544f9e2f
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1796203603
- current timestamp: 1796203603

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796203603 (main branch discovery), not current.

```diff
    contract StablecoinWithdrawalExecutor_sUSDS (eth:0x0E577Df99C43f258D38460b68326B002178B8369) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract NitroValidator (eth:0x13114c5C847a414D20755DBc2eCbe00cc98039DF) [zkmoney/NitroValidator] {
    +++ description: Validates AWS Nitro enclave attestations against the certificate chain verified by the CertManager.
      values.$precompiles:
+        ["modexp"]
    }
```

```diff
    contract OxidePortal_sUSDS (eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8) [zkmoney/v6/OxidePortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from L2_TOKEN and a signature from a TEE signer registered in the TEE_REGISTRY. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. A refund needs a zk proof against that snapshot and a registered signer's signature.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract AcrossBridgeEscrow (eth:0x49e5A38c822E22222D1c7A7445e73B33B484EfF6) [zkmoney/v6/AcrossBridgeEscrow] {
    +++ description: AcrossBridgeEscrow implementation. A clone swaps its DAI to USDC or USDT on the Curve 3pool and deposits it into Across's SpokePool, whose relayers pay the recipient on the destination chain. If the deposit is never filled, Across refunds the clone, and only the recovery key committed in its address can move the funds.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract OxidePortal_steakUSDC (eth:0x4a29C4b0ED569621f0B38Aa2EF7633A950207bDf) [zkmoney/v6/OxidePortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from L2_TOKEN and a signature from a TEE signer registered in the TEE_REGISTRY. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. A refund needs a zk proof against that snapshot and a registered signer's signature.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract StablecoinWithdrawalExecutor (eth:0x7929694e5353ebE5908305aD680Dd600B08a99Ff) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract FrozenNotesRefundVerifier (eth:0x880F3C8356A930522896A7c539157D4c87F95377) [zkmoney/v6/FrozenNotesRefundVerifier] {
    +++ description: UltraHonk verifier for refunds of notes that were unspent when the zk.money portal froze. Its verification key is immutable.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract FrozenDepositsRefundVerifier (eth:0xa460C3130D1701a94f76d1122362C0D127f1C6A3) [zkmoney/v6/FrozenDepositsRefundVerifier] {
    +++ description: UltraHonk verifier for refunds of deposits that reached Aztec but were unspent when the zk.money portal froze. Its verification key is immutable.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract StablecoinWithdrawalExecutor_steakUSDC (eth:0xA72bdcBE8901101f26D764698Ae120D0aE580d67) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract NameRegistry (eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a) [zkmoney/NameRegistry] {
    +++ description: Registry of zk.money names. It points to the RegistrationController and the AccountMetadataRegistry, which together decide where payments to a zk.money name resolve to.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SkyEscrow (eth:0xB61D97Faf96ec8de617aAF54F4764d01cfd25b8b) [zkmoney/SkyEscrow] {
    +++ description: Implementation for savings conversion escrows. Each clone fixes the route, deposit commitment, relayer tip and recovery commitment in its address. It converts DAI into sUSDS or redeposits DAI after a savings withdrawal. The recovery account can reclaim stranded tokens, including shares taken without redemption.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SwapEscrow (eth:0xc953308e66DA19881d8ddD240E6369Db8Ef72Ab9) [zkmoney/SwapEscrowV2] {
    +++ description: SwapEscrowV2 implementation. A clone swaps via the Curve 3pool (and Uniswap for ETH) with a slippage bound of 100 bps for stablecoins and 200 bps against the Chainlink ETH/USD price for ETH. It can first swap a capped share of the DAI to ETH for the recipient's gas. If the swap cannot execute, only the recovery key committed in the clone's address can move the funds.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract OxidePortal (eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042) [zkmoney/v6/OxidePortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from L2_TOKEN and a signature from a TEE signer registered in the TEE_REGISTRY. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. A refund needs a zk proof against that snapshot and a registered signer's signature.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract OxideAccount (eth:0xdA0D7cD0f49cE7b1D04bf03eE56374a8981c2844) [zkmoney/OxideAccount] {
    +++ description: Immutable implementation of users' L1 accounts. The bootstrap key authorizes the first passkey. Once a passkey is installed, only the user's passkeys can authorize operations and manage keys. The last passkey cannot be removed. Deposit recovery checks signatures against this account.
      values.$precompiles:
+        ["ecrecover","modexp","p256Verify"]
    }
```

```diff
    contract CertManager (eth:0xe3DDDf3D4B624F49B4CeB81807338CCa14f5dd86) [zkmoney/CertManager] {
    +++ description: Verifies and caches AWS Nitro attestation certificates. The only trust anchor is the hardcoded AWS Nitro root certificate.
      values.$precompiles:
+        ["modexp"]
    }
```

```diff
    contract ResolverVerifier (eth:0xE80d96eB67c620b0708E1949fd2a79fdACa553aE) [zkmoney/v6/ResolverVerifier] {
    +++ description: UltraHonk verifier for the zk.money resolver circuit with a hardcoded verification key, generated by a newer Barretenberg than the v5 resolver verifier. The Resolver uses it to check that a resolver operator's answer matches the user's registered keys and L2 address.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract RegistrationController (eth:0xeC4DDC3B27fFfc9593eE63085CbF05BfFAB6be37) [zkmoney/v6/RegistrationController] {
    +++ description: Completes paid name registrations from blessed registration addresses: deploys the user's L1 account, claims the name, writes the user record, optionally announces the name on Aztec through the NAME_PORTAL, and installs the user's first passkey. Fees above the relayer fee go to an allowlisted beneficiary.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract UnprocessedDepositRefundVerifier (eth:0xF15780eB45c49a7cB4FB0BF178D3DaF0F1D68c8a) [zkmoney/v6/UnprocessedDepositRefundVerifier] {
    +++ description: UltraHonk verifier for refunds of deposits that never reached Aztec before the zk.money portal froze. Its verification key is immutable.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

Generated with discovered.json: 0x82d4510b8444df6de0656721e239038ec37a8035

# Diff at Wed, 02 Dec 2026 09:34:44 GMT:

- id: db362812
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5a6cfda5ab8c010d6fe41223924a00b802db133b block: 1794571906
- current timestamp: 1796203603

## Description

The resolver operator 0x4748…b664 moves its gateway URL from rop-v6.v6-prod.oxide.zk.money to rop-v6.zk.money, both on CloudFront under the zk.money domain.

## Watched changes

```diff
    contract AccountMetadataRegistry (eth:0xDA79Bae4485c40291363D885Aae5B543d2D0Efa9) [zkmoney/AccountMetadataRegistry] {
    +++ description: Stores user records (Aztec L2 address, keys, chosen resolver operator) and resolver operator entries. User records can be written by the user or by the RegistrationController. Anyone can register as a resolver operator.
      values.resolverOperators.eth:0x4748f1359c4dFf0cfB7A36968C05cc314016b664.2:
-        "https://rop-v6.v6-prod.oxide.zk.money/{sender}/{data}.json"
+        "https://rop-v6.zk.money/{sender}/{data}.json"
    }
```

Generated with discovered.json: 0x3a0b8cc3956ec557b956974fc0bd788d8c9afd96

# Diff at Wed, 18 Nov 2026 10:52:31 GMT:

- id: 568e5918
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4a9423cc3b7142ce555e610050055e819db4d7d9 block: 1794571906
- current timestamp: 1794571906

## Description

Add the Across bridge-out escrow factory, which Desktop v0.13.0 reaches when the user withdraws to another chain.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794571906 (main branch discovery), not current.

```diff
+   Status: CREATED
    contract AcrossBridgeEscrowFactory (eth:0x482fCB714Eb34075453a9e5954EbEe9c85BC9142) [zkmoney/v6/AcrossBridgeEscrowFactory]
    +++ description: Bridge-out on withdraw: a withdrawal can pay DAI to an AcrossBridgeEscrow clone whose destination chain, recipient, Across fee, tip and recovery commitment are fixed in its address. Anyone can deploy and execute a funded clone.
```

```diff
+   Status: CREATED
    contract AcrossBridgeEscrow (eth:0x49e5A38c822E22222D1c7A7445e73B33B484EfF6) [zkmoney/v6/AcrossBridgeEscrow]
    +++ description: AcrossBridgeEscrow implementation. A clone swaps its DAI to USDC or USDT on the Curve 3pool and deposits it into Across's SpokePool, whose relayers pay the recipient on the destination chain. If the deposit is never filled, Across refunds the clone, and only the recovery key committed in its address can move the funds.
```

Generated with discovered.json: 0xc0228be9efe21787c72e1fa77b0e73e38b4c813c

# Diff at Mon, 16 Nov 2026 10:29:55 GMT:

- id: b1d59c14
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a804ec828ab17a3a4cb8da9318a87814cec12858 block: 1793614694
- current timestamp: 1794571906

## Description

Aztec Labs redeployed the zk.money naming and deposit address contracts, and the NameRegistry and the zk.money ENS record point to them. ETHBEAT verified them on Etherscan and Sourcify from public source (zkmoney-public 7a72b6b4, vendor/oxide/l1-contracts).
- Resolver: https://disco.l2beat.com/diff/eth:0xc329a74542688a3c4948B7d46F204d3d7e5Dd525/eth:0x3dc71762063D7b87b3F79b3B98E03F0051b00A6e
- RegistrationController: https://disco.l2beat.com/diff/eth:0x45F626E2a4D63232677C96B163ac46e20514a915/eth:0xeC4DDC3B27fFfc9593eE63085CbF05BfFAB6be37
- SIPAFactory: https://disco.l2beat.com/diff/eth:0x186C20F0F294378E1DecA7419c667e44c73E992C/eth:0x532eDc4A4113602c18029d80d9770d959c52AEd7
- ForwardingTable: https://disco.l2beat.com/diff/eth:0xFf839a8Be7c90c804F42563f352324cEBcDfe41C/eth:0x4cb0082B40d3CeE3Cf5237282d34B51129FF49Bd
- DepositSIPA: https://disco.l2beat.com/diff/eth:0xBFe3dE3C4466cbC5803A756847208c69B3BAe401/eth:0xCf6B670FEbDf61C4b52c30a9958631161d7294FE
- RegistrationSIPA: https://disco.l2beat.com/diff/eth:0x96A52ed47Af73423D4b8a920913e5c1ceFdC1319/eth:0x0dfaF0E5521CB1aEFfcA4458888e39374095eF93
- ResolverVerifier: https://disco.l2beat.com/diff/eth:0x1E63715af06Bb12331f6A319b46253713e4d0206/eth:0xE80d96eB67c620b0708E1949fd2a79fdACa553aE, built with Barretenberg 6.0.0 under a new key 0x012486c7…. ETHBEAT regenerated the key and the exact verifier source from the public resolver circuit.

The risks stay the same. The only code change is an open uint8 intent instead of an enum, so a deployed factory and table accept intents a later release adds. Sweep, recovery, routing and fee rules, the Resolver's proof check, owner, fees and beneficiary are unchanged. The RegistrationController accepts only registration addresses of the new factory. Addresses of the old factory keep their code and table, and their funds stay recoverable.

New intent 4, AddPasskeySIPA (compare UserOpSIPA: https://disco.l2beat.com/diff/eth:0x5180f0659D021368CDF5c4499967B9A329C775A0/eth:0x1890474918e04447b0ab718ffe60df749d953dc4). Sweeping a funded clone runs the account operation fixed in its address, signed by the account's current keys: add a passkey, set the user record, announce the account on Aztec. It then deposits the rest. The new factory blesses no open-ended UserOp intent.

New OxidePortal_steakUSDC (eth:0x4a29C4b0ED569621f0B38Aa2EF7633A950207bDf) for Steakhouse Prime USDC on Morpho, with the same verified portal code, TeeRegistry and refund verifiers. It holds about 31 USDC. Moving funds in routes DAI through a MultiStepExecutor, Maker's PSM, the vault and a PortalDepositAdapter, all verified and outside discovery. The Oxide manifest also lists the steakUSDC portal's PlainWithdrawalExecutor (eth:0xc1Db06e5B9096ab71dF8F461D3DD08CD8438f698) and one StablecoinWithdrawalExecutor per portal, an optional payout contract that no withdrawal has used yet. Its routes to USDC and USDT and its gas swap use fixed DAI venues, so they only work on the DAI portal's executor. The recovery account a withdrawal commits to can execute it at any time through recover and name the recipient. Their subsidy contracts pay relayers from their own balance and cannot change routing.

Config: shapes for the new contracts in the zkmoney templates, new AddPasskeySIPA and v6 ResolverVerifier templates. SIPAFactory reads the current implementation per intent from its events. The replaced SIPAFactory stays as LegacySIPAFactory with its table and implementations. PortalFactory lists its portals. ensNode moved into the Resolver template. Ossification event for the switch. The zk catalog lists the v6 resolver verifier with its verification steps. The payout contracts of the manifest are discovered, the StablecoinWithdrawalExecutor with a template that is not critical, since it is an optional route that holds funds only in transit.

## Watched changes

```diff
    contract StablecoinWithdrawalExecutor_sUSDS (eth:0x0E577Df99C43f258D38460b68326B002178B8369) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/v6/StablecoinWithdrawalExecutor"
      sourceHashes:
+        ["0x555ba4da47b09e95d431afc282a6e44f675dce5a3219350277df3d4ea8bf612b"]
      description:
+        "Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for."
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1794503639
      sinceBlock:
+        26400287
      values:
+        {"$immutable":true,"ASSET":"eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD","BENEFICIARY":"eth:0x4A311A8DAC3ab9553722e615472F70459B09dE27","FEE":"100000000000000000","MAX_DAI_FOR_GAS":"50000000000000000000","PORTAL":"eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8","PRICE_FEED":"eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","ROUTE_DAI":2,"ROUTE_USDC":0,"ROUTE_USDT":1}
      fieldMeta:
+        {"FEE":{"description":"Fee in ASSET (wei) taken from each ordinary withdrawal."}}
      implementationNames:
+        {"eth:0x0E577Df99C43f258D38460b68326B002178B8369":"StablecoinWithdrawalExecutor"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
-   Status: DELETED
    contract ResolverVerifier (eth:0x1E63715af06Bb12331f6A319b46253713e4d0206) [zkmoney/ResolverVerifier]
    +++ description: UltraHonk verifier for the zk.money resolver circuit with a hardcoded verification key. The Resolver uses it to check that a resolver operator's answer matches the user's registered keys and L2 address.
```

```diff
-   Status: DELETED
    contract ZKTranscriptLib (eth:0x428Fa81B22AAF7C9acb9c73D114894886E3F7d4d) [zkmoney/ResolverVerifierLibrary]
    +++ description: Runtime library immutably linked into the zk.money resolver verifier. It evaluates circuit constraints or derives Fiat-Shamir challenges for zero-knowledge UltraHonk proofs.
```

```diff
-   Status: DELETED
    contract RegistrationController (eth:0x45F626E2a4D63232677C96B163ac46e20514a915) [zkmoney/v6/RegistrationController]
    +++ description: Completes paid name registrations from blessed registration addresses: deploys the user's L1 account, claims the name, writes the user record, optionally announces the name on Aztec through the NAME_PORTAL, and installs the user's first passkey. Fees above the relayer fee go to an allowlisted beneficiary.
```

```diff
    contract StablecoinWithdrawalExecutor (eth:0x7929694e5353ebE5908305aD680Dd600B08a99Ff) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      name:
+        "StablecoinWithdrawalExecutor"
      template:
+        "zkmoney/v6/StablecoinWithdrawalExecutor"
      sourceHashes:
+        ["0x555ba4da47b09e95d431afc282a6e44f675dce5a3219350277df3d4ea8bf612b"]
      description:
+        "Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for."
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1794498551
      sinceBlock:
+        26399864
      values:
+        {"$immutable":true,"ASSET":"eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","BENEFICIARY":"eth:0x88ef976262BF715a3B0D24146fC3bb1B18464e61","FEE":"100000000000000000","MAX_DAI_FOR_GAS":"50000000000000000000","PORTAL":"eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042","PRICE_FEED":"eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","ROUTE_DAI":2,"ROUTE_USDC":0,"ROUTE_USDT":1}
      fieldMeta:
+        {"FEE":{"description":"Fee in ASSET (wei) taken from each ordinary withdrawal."}}
      implementationNames:
+        {"eth:0x7929694e5353ebE5908305aD680Dd600B08a99Ff":"StablecoinWithdrawalExecutor"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    EOA (eth:0x8c5EE3f90cA6D24eD2e2c1817f0caEE89e521601) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x3dc71762063D7b87b3F79b3B98E03F0051b00A6e","description":"replace this Resolver as the ENS resolver of zk.money names, which decides the addresses that payments to these names resolve to.","role":".ensNodeOwner"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x4cb0082B40d3CeE3Cf5237282d34B51129FF49Bd","description":"add rows for unlisted tokens, add fees for unlisted intents, and change the beneficiary of deposit-address fees. A new row can route an unlisted token to any contract that reports that token as UNDERLYING and the table's ROLLUP_VERSION.","role":".owner"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x532eDc4A4113602c18029d80d9770d959c52AEd7","description":"bless deposit address implementations and approve ForwardingTables. A newly blessed implementation for an intent decides the code of every new deposit address for that intent. Earlier blessings are never revoked.","role":".owner"}
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0xc329a74542688a3c4948B7d46F204d3d7e5Dd525","description":"replace this Resolver as the ENS resolver of zk.money names, which decides the addresses that payments to these names resolve to.","role":".ensNodeOwner"}
    }
```

```diff
    contract StablecoinWithdrawalExecutor_steakUSDC (eth:0xA72bdcBE8901101f26D764698Ae120D0aE580d67) [zkmoney/v6/StablecoinWithdrawalExecutor] {
    +++ description: Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/v6/StablecoinWithdrawalExecutor"
      sourceHashes:
+        ["0x555ba4da47b09e95d431afc282a6e44f675dce5a3219350277df3d4ea8bf612b"]
      description:
+        "Optional payout contract for withdrawals and refunds. Only the PORTAL can call it. An ordinary withdrawal first pays FEE to BENEFICIARY. It pays the recipient committed on Aztec in ASSET. Its routes to USDC and USDT and its swap of up to MAX_DAI_FOR_GAS to ETH use fixed DAI venues (Maker's PSM, Curve 3pool, the Uniswap v2 DAI/WETH pair), so they only work when ASSET is DAI. Through recover, the recovery account committed on Aztec can execute a pending withdrawal itself at any time and have ASSET paid to a recipient it signs for."
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1794499043
      sinceBlock:
+        26399905
      values:
+        {"$immutable":true,"ASSET":"eth:0xbeef088055857739C12CD3765F20b7679Def0f51","BENEFICIARY":"eth:0x6D8F09A38578fDF69244E5207735c458f3A640BB","FEE":"100000000000000000","MAX_DAI_FOR_GAS":"50000000000000000000","PORTAL":"eth:0x4a29C4b0ED569621f0B38Aa2EF7633A950207bDf","PRICE_FEED":"eth:0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419","ROUTE_DAI":2,"ROUTE_USDC":0,"ROUTE_USDT":1}
      fieldMeta:
+        {"FEE":{"description":"Fee in ASSET (wei) taken from each ordinary withdrawal."}}
      implementationNames:
+        {"eth:0xA72bdcBE8901101f26D764698Ae120D0aE580d67":"StablecoinWithdrawalExecutor"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract NameRegistry (eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a) [zkmoney/NameRegistry] {
    +++ description: Registry of zk.money names. It points to the RegistrationController and the AccountMetadataRegistry, which together decide where payments to a zk.money name resolve to.
+++ severity: HIGH
      values.registrationController:
-        "eth:0x45F626E2a4D63232677C96B163ac46e20514a915"
+        "eth:0xeC4DDC3B27fFfc9593eE63085CbF05BfFAB6be37"
+++ severity: HIGH
      values.resolver:
-        "eth:0xc329a74542688a3c4948B7d46F204d3d7e5Dd525"
+        "eth:0x3dc71762063D7b87b3F79b3B98E03F0051b00A6e"
    }
```

```diff
    contract PlainWithdrawalExecutor_steakUSDC (eth:0xc1Db06e5B9096ab71dF8F461D3DD08CD8438f698) [zkmoney/v6/PlainWithdrawalExecutor] {
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/v6/PlainWithdrawalExecutor"
      sourceHashes:
+        ["0x557fd23f0fa02460a25d8aaf0bf6c04e809f799d3defe2fae4ddd084dee51e2a"]
      description:
+        "Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee."
      critical:
+        true
      deployerAddress:
+        "eth:0x2A1888d8Ba7375d6f3A153B606c74c77C4980CD4"
      sinceTimestamp:
+        1794499043
      sinceBlock:
+        26399905
      values:
+        {"$immutable":true,"ASSET":"eth:0xbeef088055857739C12CD3765F20b7679Def0f51","BENEFICIARY":"eth:0x6D8F09A38578fDF69244E5207735c458f3A640BB","FEE":"100000000000000000","PORTAL":"eth:0x4a29C4b0ED569621f0B38Aa2EF7633A950207bDf","SUBSIDY":"eth:0xDDda492a076Cc719ce17D6bC03d01a00Abd042a3"}
      fieldMeta:
+        {"FEE":{"description":"Fee in ASSET (wei) taken from each ordinary withdrawal."},"SUBSIDY":{"description":"Pays relayers of this executor's payouts from operator funds."}}
      implementationNames:
+        {"eth:0xc1Db06e5B9096ab71dF8F461D3DD08CD8438f698":"PlainWithdrawalExecutor"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
-   Status: DELETED
    contract Resolver (eth:0xc329a74542688a3c4948B7d46F204d3d7e5Dd525) [zkmoney/Resolver]
    +++ description: ENS resolver for zk.money names. It returns a deposit address derived from a resolver operator's answer, which must come with a zk proof that it matches the user's registered keys and L2 address in the AccountMetadataRegistry.
```

```diff
    contract PortalFactory (eth:0xCeae64c7211a2208afFc4F396ADD1D46996Cd2A2) [zkmoney/v6/PortalFactory] {
    +++ description: Deploys OxidePortals that share its TEE_REGISTRY and refund verifiers. Each portal is a separate escrow for one token and one L2 token contract, and nothing in a deployed portal refers back to the factory.
+++ description: OxidePortals deployed by this factory.
      values.portals.2:
+        "eth:0x4a29C4b0ED569621f0B38Aa2EF7633A950207bDf"
    }
```

```diff
-   Status: DELETED
    contract RelationsLib (eth:0xCEBD4589238699fcD7FEA8F89f05AE35F4D7E8c4) [zkmoney/ResolverVerifierLibrary]
    +++ description: Runtime library immutably linked into the zk.money resolver verifier. It evaluates circuit constraints or derives Fiat-Shamir challenges for zero-knowledge UltraHonk proofs.
```

```diff
    contract AccountMetadataRegistry (eth:0xDA79Bae4485c40291363D885Aae5B543d2D0Efa9) [zkmoney/AccountMetadataRegistry] {
    +++ description: Stores user records (Aztec L2 address, keys, chosen resolver operator) and resolver operator entries. User records can be written by the user or by the RegistrationController. Anyone can register as a resolver operator.
      values.resolverOperators.eth:0x4748f1359c4dFf0cfB7A36968C05cc314016b664.3:
-        "eth:0xFf839a8Be7c90c804F42563f352324cEBcDfe41C"
+        "eth:0x4cb0082B40d3CeE3Cf5237282d34B51129FF49Bd"
    }
```

```diff
+   Status: CREATED
    contract RegistrationSIPA (eth:0x0dfaF0E5521CB1aEFfcA4458888e39374095eF93) [zkmoney/v6/RegistrationSIPA]
    +++ description: Implementation of zk.money registration addresses. Sweeping a funded clone registers the name through the current RegistrationController of the NameRegistry, pays the committed and listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
```

```diff
+   Status: CREATED
    contract AddPasskeySIPA (eth:0x1890474918E04447B0aB718fFE60DF749d953DC4) [zkmoney/v6/AddPasskeySIPA]
    +++ description: Implementation of zk.money addresses that add a passkey to a user's L1 account. Sweeping a funded clone swaps USDC or USDT to DAI and runs the account operation fixed in the clone's address through the ERC-4337 EntryPoint, signed by the account's current keys: it adds the passkey, writes the user record and announces the account on Aztec through the NAME_PORTAL. It then pays the listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
```

```diff
+   Status: CREATED
    contract Resolver (eth:0x3dc71762063D7b87b3F79b3B98E03F0051b00A6e) [zkmoney/Resolver]
    +++ description: ENS resolver for zk.money names. It returns a deposit address derived from a resolver operator's answer, which must come with a zk proof that it matches the user's registered keys and L2 address in the AccountMetadataRegistry.
```

```diff
+   Status: CREATED
    contract OxidePortal_steakUSDC (eth:0x4a29C4b0ED569621f0B38Aa2EF7633A950207bDf) [zkmoney/v6/OxidePortal]
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from L2_TOKEN and a signature from a TEE signer registered in the TEE_REGISTRY. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. A refund needs a zk proof against that snapshot and a registered signer's signature.
```

```diff
+   Status: CREATED
    contract ForwardingTable (eth:0x4cb0082B40d3CeE3Cf5237282d34B51129FF49Bd) [zkmoney/v6/ForwardingTable]
    +++ description: Routing table of zk.money deposit addresses. For each listed token it names the portal that deposit addresses using this table sweep into, and per intent the fee for the beneficiary and the tip for the sweeper. Rows and intents can only be added, never changed or removed.
```

```diff
+   Status: CREATED
    contract SIPAFactory (eth:0x532eDc4A4113602c18029d80d9770d959c52AEd7) [zkmoney/v6/SIPAFactory]
    +++ description: Deploys zk.money deposit addresses (SIPAs) as deterministic clones. A clone counts as blessed when its implementation was blessed and its ForwardingTable approved. Each clone's code and table are fixed in its address. New deposit addresses, from the wallet or the Resolver, clone the current implementation for their intent.
```

```diff
+   Status: CREATED
    contract ZKTranscriptLib (eth:0x53a5471615868c8C82595ed1EEA2bb66e4beCF82) [zkmoney/ResolverVerifierLibrary]
    +++ description: Runtime library immutably linked into the zk.money resolver verifier. It evaluates circuit constraints or derives Fiat-Shamir challenges for zero-knowledge UltraHonk proofs.
```

```diff
+   Status: CREATED
    contract RelationsLib (eth:0xC4b631c02Aa134D83237D798aF501B3389e0ebAe) [zkmoney/ResolverVerifierLibrary]
    +++ description: Runtime library immutably linked into the zk.money resolver verifier. It evaluates circuit constraints or derives Fiat-Shamir challenges for zero-knowledge UltraHonk proofs.
```

```diff
+   Status: CREATED
    contract DepositSIPA (eth:0xCf6B670FEbDf61C4b52c30a9958631161d7294FE) [zkmoney/v6/DepositSIPA]
    +++ description: Implementation of zk.money deposit addresses. Anyone can sweep a funded clone, which swaps USDC or USDT to DAI, pays the fees its ForwardingTable lists and deposits the rest into the portal that table names for the token, for the recipient fixed in the clone's address. The recipient's account can recover any funds from the clone.
```

```diff
+   Status: CREATED
    contract ResolverVerifier (eth:0xE80d96eB67c620b0708E1949fd2a79fdACa553aE) [zkmoney/v6/ResolverVerifier]
    +++ description: UltraHonk verifier for the zk.money resolver circuit with a hardcoded verification key, generated by a newer Barretenberg than the v5 resolver verifier. The Resolver uses it to check that a resolver operator's answer matches the user's registered keys and L2 address.
```

```diff
+   Status: CREATED
    contract RegistrationController (eth:0xeC4DDC3B27fFfc9593eE63085CbF05BfFAB6be37) [zkmoney/v6/RegistrationController]
    +++ description: Completes paid name registrations from blessed registration addresses: deploys the user's L1 account, claims the name, writes the user record, optionally announces the name on Aztec through the NAME_PORTAL, and installs the user's first passkey. Fees above the relayer fee go to an allowlisted beneficiary.
```

## Source code changes

```diff
.../projects/zkmoneyv6/.flat/AddPasskeySIPA.sol    | 11458 +++++++++++++++++++
 .../src/projects/zkmoneyv6/.flat/DepositSIPA.sol   |  3342 ++++++
 .../projects/zkmoneyv6/.flat/ForwardingTable.sol   |  2209 ++++
 .../zkmoneyv6/.flat/OxidePortal_steakUSDC.sol      |  4873 ++++++++
 .../.flat/PlainWithdrawalExecutor_steakUSDC.sol    |  4458 ++++++++
 .../RegistrationController.sol                     |   545 +-
 .../projects/zkmoneyv6/.flat/RegistrationSIPA.sol  |  3381 ++++++
 .../{.flat@1793614694 => .flat}/RelationsLib.sol   |    56 +-
 .../{.flat@1793614694 => .flat}/Resolver.sol       |   115 +-
 .../ResolverVerifier.sol                           |   181 +-
 .../src/projects/zkmoneyv6/.flat/SIPAFactory.sol   |  2773 +++++
 .../.flat/StablecoinWithdrawalExecutor.sol         |  8263 +++++++++++++
 .../.flat/StablecoinWithdrawalExecutor_sUSDS.sol   |  8263 +++++++++++++
 .../StablecoinWithdrawalExecutor_steakUSDC.sol     |  8263 +++++++++++++
 .../ZKTranscriptLib.sol                            |    50 +-
 15 files changed, 57833 insertions(+), 397 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793614694 (main branch discovery), not current.

```diff
    contract LegacySIPAFactory (eth:0x186C20F0F294378E1DecA7419c667e44c73E992C) [zkmoney/v6/SIPAFactory] {
    +++ description: Deploys zk.money deposit addresses (SIPAs) as deterministic clones. A clone counts as blessed when its implementation was blessed and its ForwardingTable approved. Each clone's code and table are fixed in its address. New deposit addresses, from the wallet or the Resolver, clone the current implementation for their intent.
      name:
-        "SIPAFactory"
+        "LegacySIPAFactory"
      values.depositImplementation:
-        "eth:0xBFe3dE3C4466cbC5803A756847208c69B3BAe401"
      values.registrationImplementation:
-        "eth:0x96A52ed47Af73423D4b8a920913e5c1ceFdC1319"
      values.userOpImplementation:
-        "eth:0x5180f0659D021368CDF5c4499967B9A329C775A0"
+++ description: Current implementation per intent (1 = Deposit, 2 = Registration, 3 = UserOp, 4 = AddPasskey), cloned by new addresses for that intent.
+++ severity: HIGH
      values.implementations:
+        {"1":"eth:0xBFe3dE3C4466cbC5803A756847208c69B3BAe401","2":"eth:0x96A52ed47Af73423D4b8a920913e5c1ceFdC1319","3":"eth:0x5180f0659D021368CDF5c4499967B9A329C775A0"}
      fieldMeta.depositImplementation:
-        {"severity":"HIGH","description":"Implementation cloned by new deposit addresses."}
      fieldMeta.registrationImplementation:
-        {"severity":"HIGH","description":"Implementation cloned by new name registration addresses."}
      fieldMeta.userOpImplementation:
-        {"severity":"HIGH","description":"Implementation cloned by new deposit addresses that run an ERC-4337 user operation."}
      fieldMeta.blessedImplementations.description:
-        "Blessed implementations per intent (1 = Deposit, 2 = Registration, 3 = UserOp). Clones of any of them count as blessed."
+        "All blessed implementations with their intent. Clones of any of them count as blessed."
      fieldMeta.implementations:
+        {"severity":"HIGH","description":"Current implementation per intent (1 = Deposit, 2 = Registration, 3 = UserOp, 4 = AddPasskey), cloned by new addresses for that intent."}
    }
```

```diff
    contract LegacyUserOpSIPA (eth:0x5180f0659D021368CDF5c4499967B9A329C775A0) [zkmoney/v6/UserOpSIPA] {
    +++ description: Implementation of zk.money deposit addresses that carry an operation of the user's L1 account. Sweeping a funded clone executes the account operation fixed in the clone's address through the ERC-4337 EntryPoint, with the user's signature, then pays the listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
      name:
-        "UserOpSIPA"
+        "LegacyUserOpSIPA"
    }
```

```diff
    contract LegacyRegistrationSIPA (eth:0x96A52ed47Af73423D4b8a920913e5c1ceFdC1319) [zkmoney/v6/RegistrationSIPA] {
    +++ description: Implementation of zk.money registration addresses. Sweeping a funded clone registers the name through the current RegistrationController of the NameRegistry, pays the committed and listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
      name:
-        "RegistrationSIPA"
+        "LegacyRegistrationSIPA"
    }
```

```diff
    contract LegacyDepositSIPA (eth:0xBFe3dE3C4466cbC5803A756847208c69B3BAe401) [zkmoney/v6/DepositSIPA] {
    +++ description: Implementation of zk.money deposit addresses. Anyone can sweep a funded clone, which swaps USDC or USDT to DAI, pays the fees its ForwardingTable lists and deposits the rest into the portal that table names for the token, for the recipient fixed in the clone's address. The recipient's account can recover any funds from the clone.
      name:
-        "DepositSIPA"
+        "LegacyDepositSIPA"
    }
```

```diff
    contract Resolver (eth:0xc329a74542688a3c4948B7d46F204d3d7e5Dd525) [zkmoney/Resolver] {
    +++ description: ENS resolver for zk.money names. It returns a deposit address derived from a resolver operator's answer, which must come with a zk proof that it matches the user's registered keys and L2 address in the AccountMetadataRegistry.
      fieldMeta.ensNode.description:
-        "ENS node monitored for this deployment."
+        "ENS node of zk.money."
    }
```

```diff
    contract PortalFactory (eth:0xCeae64c7211a2208afFc4F396ADD1D46996Cd2A2) [zkmoney/v6/PortalFactory] {
    +++ description: Deploys OxidePortals that share its TEE_REGISTRY and refund verifiers. Each portal is a separate escrow for one token and one L2 token contract, and nothing in a deployed portal refers back to the factory.
+++ description: OxidePortals deployed by this factory.
      values.portals:
+        ["eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042","eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8"]
      fieldMeta.portals:
+        {"description":"OxidePortals deployed by this factory."}
    }
```

```diff
    contract LegacyForwardingTable (eth:0xFf839a8Be7c90c804F42563f352324cEBcDfe41C) [zkmoney/v6/ForwardingTable] {
    +++ description: Routing table of zk.money deposit addresses. For each listed token it names the portal that deposit addresses using this table sweep into, and per intent the fee for the beneficiary and the tip for the sweeper. Rows and intents can only be added, never changed or removed.
      name:
-        "ForwardingTable"
+        "LegacyForwardingTable"
      fieldMeta.rows.description:
-        "Listed tokens with the portal their deposits sweep into and the fees per intent (1 = Deposit, 2 = Registration, 3 = UserOp)."
+        "Listed tokens with the portal their deposits sweep into and the fees per intent (1 = Deposit, 2 = Registration, 3 = UserOp, 4 = AddPasskey)."
    }
```

Generated with discovered.json: 0xed389da8bd2d88bda775d514db154f0c35c83193

# Diff at Mon, 02 Nov 2026 10:19:25 GMT:

- id: 0fc1d9ee
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2b8b049061be5f8409b34d1e5cecb04776a60491 block: 1793184565
- current timestamp: 1793614694

## Description

On 2026-10-29 the ForwardingTable owner moved the sweep-fee beneficiary from the deployer EOA to FPCFunderDAI, which converts DAI into Fee Juice for the ClaimFPC. The template now ignores the beneficiary as a relative, as PlainWithdrawalExecutor's does for its BENEFICIARY.

## Watched changes

```diff
    contract ForwardingTable (eth:0xFf839a8Be7c90c804F42563f352324cEBcDfe41C) [zkmoney/v6/ForwardingTable] {
    +++ description: Routing table of zk.money deposit addresses. For each listed token it names the portal that deposit addresses using this table sweep into, and per intent the fee for the beneficiary and the tip for the sweeper. Rows and intents can only be added, never changed or removed.
+++ description: Receives the beneficiary fee of each sweep through this table.
+++ severity: MEDIUM
      values._$beneficiary:
-        "eth:0x8c5EE3f90cA6D24eD2e2c1817f0caEE89e521601"
+        "eth:0x88ef976262BF715a3B0D24146fC3bb1B18464e61"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793184565 (main branch discovery), not current.

```diff
    contract PortalFactory (eth:0xCeae64c7211a2208afFc4F396ADD1D46996Cd2A2) [zkmoney/v6/PortalFactory] {
    +++ description: Deploys OxidePortals that share its TEE_REGISTRY and refund verifiers. Each portal is a separate escrow for one token and one L2 token contract, and nothing in a deployed portal refers back to the factory.
      sourceHashes.0:
-        "0x81a4e194bf469cf8462b79af746e60bc54ff7c8cf8a4f19bb976e92e32055eb8"
+        "0x95565844e25903063164a4ee1506f77c3521161c6e5ebd378600e2e0f879e9c2"
    }
```

```diff
    contract TeeRegistry (eth:0x8b705C3519169F29850D156574ec377B686bd9CD) [zkmoney/v6/TeeRegistry] {
    +++ description: Registry of the TEE signers that the zk.money portals accept for withdrawals and refunds. Anyone can register a signer with an AWS Nitro attestation of the enclave image PCR0_HASH that is at most TEE_ATTESTATION_MAX_AGE seconds old. Registration also sends an L1->L2 message to L2_RECIPIENT, whose inclusion the zk.money contracts on Aztec prove to accept the signer there. Registrations are permanent, and the approved image cannot change.
      sourceHashes.0:
-        "0xa29b758bc432026497c37814e23e844064c0cc3000403cc0d634d6902d9563fa"
+        "0x0106f719dcaae62a3e4272e72a9f22f2900508e996f036e5822c64649d27415a"
    }
```

Generated with discovered.json: 0xecc7fcef7b208945eca0780721b8de594fe55f5b

# Diff at Wed, 28 Oct 2026 11:19:00 GMT:

- id: 4cf2689b
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1793184565

## Description

Initial discovery of zk.money on Aztec v6: immutable DAI and sUSDS OxidePortals sharing one TeeRegistry with a fixed enclave image, v5-to-v6 MigrationExecutors, and deposit-address, name and resolver contracts. The deployer EOA owns the SIPAFactory, ForwardingTable and NameRegistry.

## Initial discovery

```diff
+   Status: CREATED
    contract NitroValidator (eth:0x13114c5C847a414D20755DBc2eCbe00cc98039DF) [zkmoney/NitroValidator]
    +++ description: Validates AWS Nitro enclave attestations against the certificate chain verified by the CertManager.
```

```diff
+   Status: CREATED
    contract NamePortal (eth:0x158161B257f9bAD34C12Dd8D52638424b216c3a2) [zkmoney/v6/NamePortal]
    +++ description: Announces a zk.money name on Aztec. Anyone can send an L1->L2 message carrying a named account's name hash and bootstrap key to an Aztec address of their choice. It accepts only accounts deployed by ACCOUNT_FACTORY.
```

```diff
+   Status: CREATED
    contract SIPAFactory (eth:0x186C20F0F294378E1DecA7419c667e44c73E992C) [zkmoney/v6/SIPAFactory]
    +++ description: Deploys zk.money deposit addresses (SIPAs) as deterministic clones. A clone counts as blessed when its implementation was blessed and its ForwardingTable approved. Each clone's code and table are fixed in its address. New deposit addresses, from the wallet or the Resolver, clone the current implementation for their intent.
```

```diff
+   Status: CREATED
    contract OxideAccountFactory (eth:0x187d19EccBf2909AD3d71B798A8704D950b9C3ee) [zkmoney/OxideAccountFactory]
    +++ description: Permissionless factory for deterministic L1 accounts. The implementation is immutable and there is no administrator.
```

```diff
+   Status: CREATED
    contract ResolverVerifier (eth:0x1E63715af06Bb12331f6A319b46253713e4d0206) [zkmoney/ResolverVerifier]
    +++ description: UltraHonk verifier for the zk.money resolver circuit with a hardcoded verification key. The Resolver uses it to check that a resolver operator's answer matches the user's registered keys and L2 address.
```

```diff
+   Status: CREATED
    contract OxidePortal_sUSDS (eth:0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8) [zkmoney/v6/OxidePortal]
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from L2_TOKEN and a signature from a TEE signer registered in the TEE_REGISTRY. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. A refund needs a zk proof against that snapshot and a registered signer's signature.
```

```diff
+   Status: CREATED
    contract ZKTranscriptLib (eth:0x428Fa81B22AAF7C9acb9c73D114894886E3F7d4d) [zkmoney/ResolverVerifierLibrary]
    +++ description: Runtime library immutably linked into the zk.money resolver verifier. It evaluates circuit constraints or derives Fiat-Shamir challenges for zero-knowledge UltraHonk proofs.
```

```diff
+   Status: CREATED
    contract RegistrationController (eth:0x45F626E2a4D63232677C96B163ac46e20514a915) [zkmoney/v6/RegistrationController]
    +++ description: Completes paid name registrations from blessed registration addresses: deploys the user's L1 account, claims the name, writes the user record, optionally announces the name on Aztec through the NAME_PORTAL, and installs the user's first passkey. Fees above the relayer fee go to an allowlisted beneficiary.
```

```diff
+   Status: CREATED
    contract UserOpSIPA (eth:0x5180f0659D021368CDF5c4499967B9A329C775A0) [zkmoney/v6/UserOpSIPA]
    +++ description: Implementation of zk.money deposit addresses that carry an operation of the user's L1 account. Sweeping a funded clone executes the account operation fixed in the clone's address through the ERC-4337 EntryPoint, with the user's signature, then pays the listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
```

```diff
+   Status: CREATED
    contract OperationExecutor (eth:0x5ecE3b4EBE7137b1b6f92406dE17d9816D585c1c) [zkmoney/OperationExecutor]
    +++ description: Permissionless helper that executes a call and forwards the resulting token payout to the caller. Used by finalizers to collect fees and subsidies.
```

```diff
+   Status: CREATED
    contract MigrationExecutor (eth:0x70E9c762B02Ec645DF4BC2456271805cba80126c) [zkmoney/v6/MigrationExecutor]
    +++ description: Payout contract that moves refunds from the frozen SOURCE_PORTAL into DESTINATION_PORTAL. Only SOURCE_PORTAL can call it. It deposits the refund, minus the relayer tip committed in the refund, into DESTINATION_PORTAL for the recipient commitment the refund names.
```

```diff
+   Status: CREATED
    contract PlainWithdrawalExecutor (eth:0x7C8c2147d1BB8B83e0a0501097372de170eE702a) [zkmoney/v6/PlainWithdrawalExecutor]
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
```

```diff
+   Status: CREATED
    contract SkyEscrowFactory (eth:0x7F890e5DF3B4165D1cE4E9A42e97C44f1d7dCc09) [zkmoney/SkyEscrowFactory]
    +++ description: Deploys deterministic escrows for moving funds between the DAI and sUSDS portals. Anyone can execute a funded escrow. Its implementation and routes are immutable.
```

```diff
+   Status: CREATED
    contract FrozenNotesRefundVerifier (eth:0x880F3C8356A930522896A7c539157D4c87F95377) [zkmoney/v6/FrozenNotesRefundVerifier]
    +++ description: UltraHonk verifier for refunds of notes that were unspent when the zk.money portal froze. Its verification key is immutable.
```

```diff
+   Status: CREATED
    contract TeeRegistry (eth:0x8b705C3519169F29850D156574ec377B686bd9CD) [zkmoney/v6/TeeRegistry]
    +++ description: Registry of the TEE signers that the zk.money portals accept for withdrawals and refunds. Anyone can register a signer with an AWS Nitro attestation of the enclave image PCR0_HASH that is at most TEE_ATTESTATION_MAX_AGE seconds old. Registration also sends an L1->L2 message to L2_RECIPIENT, whose inclusion the zk.money contracts on Aztec prove to accept the signer there. Registrations are permanent, and the approved image cannot change.
```

```diff
+   Status: CREATED
    contract SwapEscrowFactory (eth:0x8F4105a55C457D796Adab90d5D9E649861E81625) [zkmoney/SwapEscrowFactoryV2]
    +++ description: Swap-on-withdraw: a withdrawal can pay DAI to a SwapEscrowV2 clone whose route, recipient, gas share and tip are fixed in its address. Anyone can deploy and execute a funded clone to pay USDC, USDT, ETH or DAI to the recipient.
```

```diff
+   Status: CREATED
    contract MigrationExecutor_sUSDS (eth:0x92270578f3A311B3ced0019a4E15701e7405b4AE) [zkmoney/v6/MigrationExecutor]
    +++ description: Payout contract that moves refunds from the frozen SOURCE_PORTAL into DESTINATION_PORTAL. Only SOURCE_PORTAL can call it. It deposits the refund, minus the relayer tip committed in the refund, into DESTINATION_PORTAL for the recipient commitment the refund names.
```

```diff
+   Status: CREATED
    contract RegistrationSIPA (eth:0x96A52ed47Af73423D4b8a920913e5c1ceFdC1319) [zkmoney/v6/RegistrationSIPA]
    +++ description: Implementation of zk.money registration addresses. Sweeping a funded clone registers the name through the current RegistrationController of the NameRegistry, pays the committed and listed fees and deposits the rest into the portal its ForwardingTable names. The recipient's account can recover any funds from the clone.
```

```diff
+   Status: CREATED
    contract FrozenDepositsRefundVerifier (eth:0xa460C3130D1701a94f76d1122362C0D127f1C6A3) [zkmoney/v6/FrozenDepositsRefundVerifier]
    +++ description: UltraHonk verifier for refunds of deposits that reached Aztec but were unspent when the zk.money portal froze. Its verification key is immutable.
```

```diff
+   Status: CREATED
    contract NameRegistry (eth:0xa9863B8F573D62377d987ccb9AF6e0000f99D14a) [zkmoney/NameRegistry]
    +++ description: Registry of zk.money names. It points to the RegistrationController and the AccountMetadataRegistry, which together decide where payments to a zk.money name resolve to.
```

```diff
+   Status: CREATED
    contract SkyEscrow (eth:0xB61D97Faf96ec8de617aAF54F4764d01cfd25b8b) [zkmoney/SkyEscrow]
    +++ description: Implementation for savings conversion escrows. Each clone fixes the route, deposit commitment, relayer tip and recovery commitment in its address. It converts DAI into sUSDS or redeposits DAI after a savings withdrawal. The recovery account can reclaim stranded tokens, including shares taken without redemption.
```

```diff
+   Status: CREATED
    contract DepositSIPA (eth:0xBFe3dE3C4466cbC5803A756847208c69B3BAe401) [zkmoney/v6/DepositSIPA]
    +++ description: Implementation of zk.money deposit addresses. Anyone can sweep a funded clone, which swaps USDC or USDT to DAI, pays the fees its ForwardingTable lists and deposits the rest into the portal that table names for the token, for the recipient fixed in the clone's address. The recipient's account can recover any funds from the clone.
```

```diff
+   Status: CREATED
    contract Resolver (eth:0xc329a74542688a3c4948B7d46F204d3d7e5Dd525) [zkmoney/Resolver]
    +++ description: ENS resolver for zk.money names. It returns a deposit address derived from a resolver operator's answer, which must come with a zk proof that it matches the user's registered keys and L2 address in the AccountMetadataRegistry.
```

```diff
+   Status: CREATED
    contract SwapEscrow (eth:0xc953308e66DA19881d8ddD240E6369Db8Ef72Ab9) [zkmoney/SwapEscrowV2]
    +++ description: SwapEscrowV2 implementation. A clone swaps via the Curve 3pool (and Uniswap for ETH) with a slippage bound of 100 bps for stablecoins and 200 bps against the Chainlink ETH/USD price for ETH. It can first swap a capped share of the DAI to ETH for the recipient's gas. If the swap cannot execute, only the recovery key committed in the clone's address can move the funds.
```

```diff
+   Status: CREATED
    contract OxidePortal (eth:0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042) [zkmoney/v6/OxidePortal]
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from L2_TOKEN and a signature from a TEE signer registered in the TEE_REGISTRY. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. A refund needs a zk proof against that snapshot and a registered signer's signature.
```

```diff
+   Status: CREATED
    contract PortalFactory (eth:0xCeae64c7211a2208afFc4F396ADD1D46996Cd2A2) [zkmoney/v6/PortalFactory]
    +++ description: Deploys OxidePortals that share its TEE_REGISTRY and refund verifiers. Each portal is a separate escrow for one token and one L2 token contract, and nothing in a deployed portal refers back to the factory.
```

```diff
+   Status: CREATED
    contract RelationsLib (eth:0xCEBD4589238699fcD7FEA8F89f05AE35F4D7E8c4) [zkmoney/ResolverVerifierLibrary]
    +++ description: Runtime library immutably linked into the zk.money resolver verifier. It evaluates circuit constraints or derives Fiat-Shamir challenges for zero-knowledge UltraHonk proofs.
```

```diff
+   Status: CREATED
    contract PlainWithdrawalExecutor_sUSDS (eth:0xd0D8E5C5B128ea7e5f2d461Afd6C669BC0877dF8) [zkmoney/v6/PlainWithdrawalExecutor]
    +++ description: Default payout contract for withdrawals and refunds. Only the PORTAL can call it. It pays the recipient and relayer tip committed on Aztec. An ordinary withdrawal first pays FEE to BENEFICIARY, while refunds pay no fee.
```

```diff
+   Status: CREATED
    contract OxideAccount (eth:0xdA0D7cD0f49cE7b1D04bf03eE56374a8981c2844) [zkmoney/OxideAccount]
    +++ description: Immutable implementation of users' L1 accounts. The bootstrap key authorizes the first passkey. Once a passkey is installed, only the user's passkeys can authorize operations and manage keys. The last passkey cannot be removed. Deposit recovery checks signatures against this account.
```

```diff
+   Status: CREATED
    contract AccountMetadataRegistry (eth:0xDA79Bae4485c40291363D885Aae5B543d2D0Efa9) [zkmoney/AccountMetadataRegistry]
    +++ description: Stores user records (Aztec L2 address, keys, chosen resolver operator) and resolver operator entries. User records can be written by the user or by the RegistrationController. Anyone can register as a resolver operator.
```

```diff
+   Status: CREATED
    contract CertManager (eth:0xe3DDDf3D4B624F49B4CeB81807338CCa14f5dd86) [zkmoney/CertManager]
    +++ description: Verifies and caches AWS Nitro attestation certificates. The only trust anchor is the hardcoded AWS Nitro root certificate.
```

```diff
+   Status: CREATED
    contract UnprocessedDepositRefundVerifier (eth:0xF15780eB45c49a7cB4FB0BF178D3DaF0F1D68c8a) [zkmoney/v6/UnprocessedDepositRefundVerifier]
    +++ description: UltraHonk verifier for refunds of deposits that never reached Aztec before the zk.money portal froze. Its verification key is immutable.
```

```diff
+   Status: CREATED
    contract SkyWithdrawalExecutor (eth:0xFE0B2B24cca52D1680103E258985A5aCA33742d5) [zkmoney/SkyWithdrawalExecutor]
    +++ description: Payout contract for sUSDS withdrawals and refunds. Only the PORTAL can execute a payout. It normally redeems sUSDS into USDS and converts USDS to DAI before paying the committed recipient and relayer tip. The recipient can complete an ordinary withdrawal in sUSDS shares through withdrawInShares, bypassing redemption.
```

```diff
+   Status: CREATED
    contract ForwardingTable (eth:0xFf839a8Be7c90c804F42563f352324cEBcDfe41C) [zkmoney/v6/ForwardingTable]
    +++ description: Routing table of zk.money deposit addresses. For each listed token it names the portal that deposit addresses using this table sweep into, and per intent the fee for the beneficiary and the tip for the sweeper. Rows and intents can only be added, never changed or removed.
```
