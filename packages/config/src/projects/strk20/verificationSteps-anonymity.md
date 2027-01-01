# Crowd of depositors

77 addresses had deposited at least 5,000 STRK at once and not taken it back by [Starknet block 20,339,145](https://voyager.online/block/20339145). This is the last block before 31 December 2026, 00:00 UTC. 5,000 STRK were worth about 368 dollars.

| Token | Amount | Addresses with one such deposit | Of those, in the last 90 days | Without addresses that got 90% back |
| --- | --- | ---: | ---: | ---: |
| STRK | 5,000 | 159 | 44 | 77 |
| USDC | 200 | 109 | 51 | 77 |
| ETH | 0.1 | 45 | 14 | 39 |
| strkBTC | 0.0025 | 42 | 3 | 35 |

At 3,000 STRK, about 220 dollars, 102 addresses remain without returned deposits. Of these, 5 deposited without the relay. For any amount, 2,718 addresses had deposited STRK and 1,069 USDC. One person can control several addresses.

## The relay's mark

The [relay contract](https://voyager.online/contract/0x0127021a1b5a52d3174c2ab077c2b043c80369250d29428cee956d76ee51584f) ends each sponsored private transaction with the event [`SponsoredTransaction`](https://github.com/avnu-labs/paymaster/blob/e0f6ea71469fd44bf2f1ab8cd0800a87e80428c6/contracts/src/forwarder.cairo#L98-L101). Its last value is a fixed number for each app. We read it for every deposit up to block 20,339,145.

| Deposit sent by | 5,000 STRK | 200 USDC |
| --- | ---: | ---: |
| Ready, mark `0x3b39…3ec7` | 65 | 59 |
| Xverse, mark `0x4bdd…b92c` | 6 | 6 |
| other transactions through the relay | 5 | 8 |
| an account without the relay, as Bramble does | 4 | 5 |

The table covers the 77 addresses per token that did not take their deposit back. An address counts in each row it used. Payments from Bramble carry the mark `0x7817…5041` since block 17,544,814. We infer this from the accounts that receive its withdrawals. It appears on 55 transactions of the pool.

## Reproduce the count

1. Use the [pool address, event selectors and token addresses](./strk20.ts) with Starknet’s `starknet_getEvents`. Read blocks 8,970,000 through 20,339,145. The last block has hash `0x261536fff76e1c78a523c1cd5a7e5bf1d5995360b1bd0a0723f489e7aac43cb`.
2. Set `keys` to `[[depositSelector, withdrawalSelector]]`. Follow every continuation token, including after short pages.
3. Read the [events](https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/packages/privacy/src/events.cairo#L17-L40). The address is `keys[1]` and the token `keys[2]`. The amount is `data[0]` for deposits and `data[3]` for withdrawals. Drop zero amounts.
4. Count distinct addresses with one deposit of at least the amount. For recent activity, keep deposits from block 15,753,989 onward.
5. Sum deposits and withdrawals per address and token. Drop addresses where `10 × withdrawn ≥ 9 × deposited`.

## Round amounts of withdrawals

We read the pool's `Withdrawal` events in blocks 15,753,989 to 20,339,145, from 2 October to 30 December 2026. We kept recipients that are account contracts or were not deployed at the last block. That drops the relay, helper contracts and shadow accounts. We also dropped zero amounts and STRK withdrawals equal to the pool fee, 2.5 STRK before block 17,485,869 and 4.5 STRK after it. This leaves 975 STRK withdrawals. Round means at most two significant digits.

| Amount | Withdrawals | Receiving addresses |
| --- | --- | --- |
| 100 STRK | 20 | 16 |
| 200 STRK | 7 | 7 |
| 500 STRK | 8 | 8 |
| 1,000 STRK | 4 | 4 |
| 5,000 STRK | 1 | 1 |

No larger round amount is common. 500 STRK were worth about 37 dollars, and smaller amounts take more withdrawals. 205 addresses had deposited at least 500 STRK at once and not taken it back. Only 7 of them deposited without the relay, as Bramble does.
