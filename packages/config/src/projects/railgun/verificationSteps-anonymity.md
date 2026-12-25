# Crowd at 0.1 ETH

At [Ethereum block 26,696,515](https://etherscan.io/block/26696515), 23 December 2026, about 18,300 addresses had shielded at least 0.1 WETH at once and not taken it back.

| Token | Amount | Addresses with one such shield | Of those, in the last 90 days | Without addresses that got 90% back |
| --- | --- | ---: | ---: | ---: |
| WETH | 0.1 | 19,658 | 2,218 | 18,321 |
| USDT | 200 | 5,782 | 2,018 | 5,597 |
| USDC | 200 | 3,633 | 771 | 3,462 |
| DAI | 200 | 984 | 86 | 899 |

The last column is an upper bound. ETH unshields leave through the RelayAdapt contracts, and 53,824 of 58,876 could be followed to a payout address. Payouts through the EIP-7702 adapters were not followed. One person can control several addresses.

## Crowd per note tree

Notes sit in trees of 65,536 entries. Each unshield publishes the number of the tree it spends from. Only notes in that tree give cover.

| Tree | Started at block | Addresses with one shield of at least 0.1 WETH |
| --- | ---: | ---: |
| 0 | first | 6,371 |
| 1 | 21,332,254 | 5,026 |
| 2 | 23,461,923 | 3,121 |
| 3 | 24,661,307 | 3,159 |
| 4 | 25,849,756 | 2,461 |
| 5 | 26,595,559 | 451 |

On 25 December 2026, at [block 26,704,800](https://etherscan.io/block/26704800), tree 5 was 15 days old and held 12,933 entries. That is 20% of its capacity. By then 464 addresses had shielded at least 0.1 WETH into it. Up to 464 more origins moved older notes into it. A 0.1 ETH unshield from tree 5 therefore has at most 928 possible origins. Of 1,119 such unshields since the tree started, 981 name tree 5 alone. Tree 4 took 104 days to fill.

When half full, trees 0 to 4 had 3,042, 2,970, 1,845, 1,634 and 1,512 depositors of at least 0.1 WETH. These five figures still include shields that returned private notes.

## Reproduce the count

1. Read `Shield` events (topic `0x3a5b9dc26075a3801a6ddccf95fec485bb7500a91b44cec1add984c21ee6db3b`) and `Unshield` events of the [pool](https://etherscan.io/address/0xFA7093CDD9EE6932B4eb2c9e1cde7CE00B1FA4b9#code) up to the pinned block. Drop zero amounts. Earlier event formats, used until block 16,788,910, are not counted.
2. Drop each shield whose transaction also emits `Nullified`. It returns notes that were already private.
3. Take the transaction sender as the depositor. Count distinct depositors with one shield of at least the amount. For recent activity, keep shields from block 26,050,748 onward.
4. Find where ETH unshields went from the internal transactions of `0x4025ee6512dbbda97049bcf5aa5d38c54af6be8a`, `0xac9f360ae85469b27aeddeafc579ef2d052ad405` and `0xc3f2c8f9d5f0705de706b1302b7a039e1e11ac88`.
5. Read the tree number from each `Shield` event and from `Nullified` for each spend. Count the depositors per tree. Count spends in the time of tree 5 that name an older tree.
6. Sum shields and unshields per address and token. Drop addresses where `10 × unshielded ≥ 9 × shielded`.
