# Crowd at 0.1 ETH

At [Ethereum block 26,751,900](https://etherscan.io/block/26751900), 31 December 2026, 71 addresses had deposited at least 0.1 ETH at once and not taken it back. We join depositors whose first ETH came from another depositor or from the same personal wallet. Such a wallet has no code and at most 5,000 transactions. This leaves 60.

| Token | Amount | Addresses with one such deposit | Of those, in the last 90 days | Without addresses that got 90% back |
| --- | --- | ---: | ---: | ---: |
| ETH | 0.1 | 81 | 46 | 71 |
| USDT | 200 | 94 | 60 | 88 |
| USDC | 200 | 77 | 27 | 49 |

One person can still control several addresses. The rows for USDT and USDC are not joined.

## Reproduce the count

1. List every token, internal and normal transaction of the [pool](https://etherscan.io/address/0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4) from block 25,543,753 up to the pinned block. Drop zero amounts.
2. Drop transactions in which another token leaves the pool. Most are swaps. A few are deposits that paid the fee in ETH.
3. Trace the rest, about 1,350 transactions, with `debug_traceTransaction` and `callTracer` on an archive node. The depositor is the first address outside Hinkal's contracts that the funds came from.
4. For the deposit addresses of the [ReceiveVaultFactory](https://etherscan.io/address/0xB2445b1f2fB462F4cF4EAdb90584ce19DBB0acfd), take the sender of the last transfer of that token before the deposit. Skip the pool and the [LI.FI router](https://etherscan.io/address/0x1231DEB6f5749EF6cE6943a275A1D3E7486F4EaE) as senders. If no other sender exists, count the deposit address itself.
5. Count distinct depositors with one deposit of at least the amount. For recent activity, keep deposits from block 26,106,281 onward.
6. Sum deposits and withdrawals per address and token. A withdrawal belongs to the address that the pool pays. Drop addresses where `10 × withdrawn ≥ 9 × deposited`.
