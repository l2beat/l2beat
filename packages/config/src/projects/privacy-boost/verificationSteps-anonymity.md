# Crowd at 0.1 ETH

At [Base block 77,424,121](https://basescan.org/block/77424121), the last one before 31 December 2026, 00:00 UTC, 13 addresses had deposited at least 0.1 WETH at once and not taken it back.

| Token | Amount | Addresses with one such deposit | Of those, in the last 90 days | Without addresses that got 90% back |
| --- | --- | ---: | ---: | ---: |
| WETH | 0.1 | 13 | 9 | 13 |
| USDC | 200 | 8 | 6 | 8 |

For any amount, 55 addresses had deposited WETH and 51 USDC. One person can control several addresses.

## Reproduce the count

1. Read the `Transfer` events of [WETH](https://basescan.org/address/0x4200000000000000000000000000000000000006#code) and [USDC](https://basescan.org/address/0x833589fcd6edb6e08f4c7c32d4f71b54bda02913#code) into the [pool](https://basescan.org/address/0x71a0fd3c76e3e937d8275a3cb6a467b70123bd40#code) from block 50,794,242 up to the pinned block. Drop zero amounts.
2. Drop transfers from the zero address, the pool and the [external call gateway](https://basescan.org/address/0x02eb6e5779f5780a5abb354341962d9312b7abe6#code). Keep portal addresses. The gateway returns swaps of private balances. Four of them brought at least 0.1 WETH, and the chain does not show whose they are.
3. Count distinct senders with one transfer of at least the amount. For recent activity, keep transfers from block 52,054,927 onward.
4. Sum transfers in and out per address and token. Drop addresses where `10 × withdrawn ≥ 9 × deposited`.
