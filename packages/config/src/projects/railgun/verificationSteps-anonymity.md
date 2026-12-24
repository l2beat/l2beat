# How many addresses could have made the same 0.1 ETH unshield?

At [Ethereum block 26,696,515](https://etherscan.io/block/26696515), 24 December 2026, about 18,300 addresses had shielded at least 0.1 WETH at once and not taken it back.

| Token | Amount | Addresses with one such shield | Without addresses that got 90% back | Shielded in the last 90 days |
| --- | --- | ---: | ---: | ---: |
| WETH | 0.1 | 19,658 | 18,321 | 2,218 |
| USDT | 200 | 5,782 | 5,597 | 2,018 |
| USDC | 200 | 3,633 | 3,462 | 771 |
| DAI | 200 | 984 | 899 | 86 |

The fourth column is an upper bound. ETH unshields leave through the RelayAdapt contracts, and 53,824 of 58,876 could be followed to a payout address. Payouts through the EIP-7702 adapters were not followed. One person can control several addresses.

## Reproduce the count

1. Read `Shield` and `Unshield` events of the [pool](https://etherscan.io/address/0xFA7093CDD9EE6932B4eb2c9e1cde7CE00B1FA4b9#code) up to the pinned block. Drop zero amounts.
2. Drop each shield whose transaction also emits `Nullified`. It returns notes that were already private.
3. Take the transaction sender as the depositor. Count distinct depositors with one shield of at least the amount. For recent activity, keep shields from block 26,050,748 onward.
4. Find where ETH unshields went from the internal transactions of `0x4025ee6512dbbda97049bcf5aa5d38c54af6be8a`, `0xac9f360ae85469b27aeddeafc579ef2d052ad405` and `0xc3f2c8f9d5f0705de706b1302b7a039e1e11ac88`.
5. Sum shields and unshields per address and token. Drop addresses where `10 × unshielded ≥ 9 × shielded`.
