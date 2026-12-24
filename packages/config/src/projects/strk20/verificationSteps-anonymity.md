# How many addresses could have made the same withdrawal of 5,000 STRK?

At [Starknet block 19,978,780](https://voyager.online/block/19978780), 24 December 2026, 76 addresses had deposited at least 5,000 STRK at once, about 260 dollars, and not taken it back.

| Token | Amount | Addresses with one such deposit | Without addresses that got 90% back | Deposited in the last 90 days |
| --- | --- | ---: | ---: | ---: |
| STRK | 5,000 | 156 | 76 | 44 |
| USDC | 200 | 107 | 76 | 50 |
| ETH | 0.1 | 45 | 39 | 15 |
| strkBTC | 0.0025 | 41 | 34 | 2 |

For any amount, 2,695 addresses had deposited STRK and 1,062 USDC. One person can control several addresses.

## Reproduce the count

1. Use the [pool address, event selectors and token addresses](./strk20.ts) with Starknet’s `starknet_getEvents`. Read blocks 8,970,000 through 19,978,780. The last block has hash `0x5f7dc191a5fec5684e66e26a9d66f327f0cb8396c119603b5f2588cd9f0d39a`.
2. Set `keys` to `[[depositSelector, withdrawalSelector]]`. Follow every continuation token, including after short pages.
3. Read the [events](https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/packages/privacy/src/events.cairo#L17-L40). The address is `keys[1]` and the token `keys[2]`. The amount is `data[0]` for deposits and `data[3]` for withdrawals. Drop zero amounts.
4. Count distinct addresses with one deposit of at least the amount. For recent activity, keep deposits from block 15,395,030 onward.
5. Sum deposits and withdrawals per address and token. Drop addresses where `10 × withdrawn ≥ 9 × deposited`.
