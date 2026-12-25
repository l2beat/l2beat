# Crowd at 5,000 STRK

76 addresses had deposited at least 5,000 STRK at once and not taken it back by [Starknet block 19,978,780](https://voyager.online/block/19978780). This is the last block before 24 December 2026, 00:00 UTC. 5,000 STRK were worth about 275 dollars.

| Token | Amount | Addresses with one such deposit | Of those, in the last 90 days | Without addresses that got 90% back |
| --- | --- | ---: | ---: | ---: |
| STRK | 5,000 | 156 | 44 | 76 |
| USDC | 200 | 107 | 50 | 76 |
| ETH | 0.1 | 45 | 15 | 39 |
| strkBTC | 0.0025 | 41 | 2 | 34 |

For any amount, 2,695 addresses had deposited STRK and 1,062 USDC. One person can control several addresses.

## The relay's mark

The [relay contract](https://voyager.online/contract/0x0127021a1b5a52d3174c2ab077c2b043c80369250d29428cee956d76ee51584f) ends each sponsored private transaction with the event [`SponsoredTransaction`](https://github.com/avnu-labs/paymaster/blob/e0f6ea71469fd44bf2f1ab8cd0800a87e80428c6/contracts/src/forwarder.cairo#L98-L101). Its last value is a fixed number for each app. We read it for every deposit up to block 20,041,443, on 25 December 2026.

| Deposit sent by | 5,000 STRK | 200 USDC |
| --- | ---: | ---: |
| Ready, mark `0x3b39…3ec7` | 64 | 59 |
| Xverse, mark `0x4bdd…b92c` | 6 | 6 |
| other transactions through the relay | 5 | 7 |
| an account without the relay, as Bramble does | 4 | 5 |

The table covers the 76 addresses per token that did not take their deposit back. An address counts in each row it used. Withdrawals from Bramble carry the mark `0x7817…5041` since block 17,544,814. We infer this from the accounts that receive them.

## Reproduce the count

1. Use the [pool address, event selectors and token addresses](./strk20.ts) with Starknet’s `starknet_getEvents`. Read blocks 8,970,000 through 19,978,780. The last block has hash `0x5f7dc191a5fec5684e66e26a9d66f327f0cb8396c119603b5f2588cd9f0d39a`.
2. Set `keys` to `[[depositSelector, withdrawalSelector]]`. Follow every continuation token, including after short pages.
3. Read the [events](https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/packages/privacy/src/events.cairo#L17-L40). The address is `keys[1]` and the token `keys[2]`. The amount is `data[0]` for deposits and `data[3]` for withdrawals. Drop zero amounts.
4. Count distinct addresses with one deposit of at least the amount. For recent activity, keep deposits from block 15,395,030 onward.
5. Sum deposits and withdrawals per address and token. Drop addresses where `10 × withdrawn ≥ 9 × deposited`.
