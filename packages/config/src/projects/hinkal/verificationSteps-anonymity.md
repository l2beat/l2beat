# How many addresses could have made the same 0.1 ETH withdrawal?

At [Ethereum block 26,696,515](https://etherscan.io/block/26696515), 24 December 2026, 72 addresses had deposited at least 0.1 ETH at once and not taken it back.

| Token | Amount | Addresses with one such deposit | Without addresses that got 90% back | Deposited in the last 90 days |
| --- | --- | ---: | ---: | ---: |
| ETH | 0.1 | 80 | 72 | 52 |
| USDT | 200 | 94 | 88 | 66 |
| USDC | 200 | 77 | 49 | 28 |

For any amount, 230 addresses had deposited ETH, 163 USDT and 149 USDC. One person can control several addresses.

## Reproduce the count

1. List every token, internal and normal transaction of the [pool](https://etherscan.io/address/0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4) from block 25,543,753 up to the pinned block. Drop zero amounts.
2. Drop transactions in which another token leaves the pool. They are swaps.
3. Trace the rest with `debug_traceTransaction` and `callTracer`. The depositor is the first address outside Hinkal's contracts that the funds came from. For the deposit addresses of the [ReceiveVaultFactory](https://etherscan.io/address/0xB2445b1f2fB462F4cF4EAdb90584ce19DBB0acfd), take whoever funded the address.
4. Count distinct depositors with one deposit of at least the amount. For recent activity, keep deposits from block 26,050,748 onward.
5. Sum deposits and withdrawals per address and token. Drop addresses where `10 × withdrawn ≥ 9 × deposited`.
