# How many addresses funded Privacy Boost?

At [Base block 72,846,180](https://basescan.org/block/72846180) on 20 December 2026, the pool had processed direct WETH deposits from 41 addresses and USDC deposits from 38. Including portal addresses still leaves fewer than 50 for either asset.

| Token | Direct requests | Processed | Distinct senders of processed requests | All funding addresses including portals |
| --- | ---: | ---: | ---: | ---: |
| WETH | 5,103 | 5,084 | 41 | 43 |
| USDC | 77 | 77 | 38 | 41 |

[One address](https://basescan.org/address/0xf977237b7d978dde922ee4909619740c73d8a49b) made 4,985 processed WETH deposits. Counting every deposit separately would give that address almost all the weight. Over the last 90 days, the pool processed WETH deposits from 32 other addresses and USDC deposits from 31.

## Reproduce the count

1. Read the [pool](https://basescan.org/address/0x71a0fd3c76e3e937d8275a3cb6a467b70123bd40#code) from deployment at block 50,794,242 through the pinned block. Use [TokenRegistry](https://basescan.org/address/0x3A0bea3a715881793cFD698dDEBcF03784f0bE03#code) to match token ID 1 to WETH and 2 to USDC.
2. Collect `DepositRequested` events. There were 5,296 distinct request IDs across all assets and origins. Call `processedDeposits(id)` on the pool at the pinned block. It returned true for 5,277. The other 19 requests were all for WETH. Their senders had other processed deposits.
3. Keep origin 0 (`UserShield`). Origin 1 records funds returning from a DeFi operation. Group by token ID and count distinct depositors with a processed request. For recent activity, keep requests from block 51,597,132 onward and exclude the frequent WETH sender.
4. Cross-check [WETH](https://basescan.org/address/0x4200000000000000000000000000000000000006#code) and [USDC](https://basescan.org/address/0x833589fcd6edb6e08f4c7c32d4f71b54bda02913#code) `Transfer` events into the pool. Exclude transfers from zero, the pool itself and the [external call gateway](https://basescan.org/address/0x02eb6e5779f5780a5abb354341962d9312b7abe6#code). Match direct requests by transaction, asset, sender and amount.
5. The 5,105 WETH transfers include two portal deposits. The 81 USDC transfers include four. For each transfer without a direct request, check for `PortalDepositRequested` in the receipt. Count the two WETH and three USDC portal addresses once each.

One range query omitted a [WETH transfer](https://basescan.org/tx/0xbf875773bcff76bb47d61c1a0f232e52c44f4524dbcb1ede240b2a62d8a08dc1). Both the receipt and a single-block query at block 69,585,505 showed it. The table includes it.

The final column counts each address once per token. It includes unprocessed transfers and counts portals separately, even if a depositor also controls a portal. A single user can control several addresses and an address can serve several users.
