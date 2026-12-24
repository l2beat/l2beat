# How many addresses could have made the same 0.1 ETH withdrawal?

At [Base block 74,400,121](https://basescan.org/block/74400121), 24 December 2026, 11 addresses had deposited at least 0.1 WETH at once and not taken it back.

| Token | Amount | Addresses with one such deposit | Without addresses that got 90% back | Deposited in the last 90 days |
| --- | --- | ---: | ---: | ---: |
| WETH | 0.1 | 11 | 11 | 7 |
| USDC | 200 | 7 | 7 | 5 |

For any amount, 45 addresses had deposited WETH and 44 USDC. One person can control several addresses.

## Reproduce the count

1. Read the `Transfer` events of [WETH](https://basescan.org/address/0x4200000000000000000000000000000000000006#code) and [USDC](https://basescan.org/address/0x833589fcd6edb6e08f4c7c32d4f71b54bda02913#code) into the [pool](https://basescan.org/address/0x71a0fd3c76e3e937d8275a3cb6a467b70123bd40#code) from block 50,794,242 up to the pinned block. Drop zero amounts.
2. Drop transfers from the zero address, the pool and the [external call gateway](https://basescan.org/address/0x02eb6e5779f5780a5abb354341962d9312b7abe6#code). Keep portal addresses.
3. Count distinct senders with one transfer of at least the amount. For recent activity, keep transfers from block 51,752,527 onward.
4. Sum transfers in and out per address and token. Drop addresses where `10 × withdrawn ≥ 9 × deposited`.
