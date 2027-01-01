# Crowd at 0.1 ETH

At [Ethereum block 26,696,515](https://etherscan.io/block/26696515), 23 December 2026, about 18,300 addresses had shielded at least 0.1 WETH at once and not taken it back.

| Token | Amount | Addresses with one such shield | Of those, in the last 90 days | Without addresses that got 90% back |
| --- | --- | ---: | ---: | ---: |
| WETH | 0.1 | 19,658 | 2,218 | 18,321 |
| USDT | 200 | 5,782 | 2,018 | 5,597 |
| USDC | 200 | 3,633 | 771 | 3,462 |
| DAI | 200 | 984 | 86 | 899 |

The last column is an upper bound. ETH unshields leave through the RelayAdapt contracts, and about 53,000 of 58,876 could be followed to a payout of the same amount. Payouts through the EIP-7702 adapters were not followed. One person can control several addresses.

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

The table stands at the block above. On 31 December 2026, at [block 26,751,864](https://etherscan.io/block/26751864), tree 5 was 22 days old and held 17,181 entries. That is 26% of its capacity. By then these addresses had one shield into it of at least the amount:

| Token | Amount | Addresses |
| --- | --- | ---: |
| WETH | 0.1 | 629 |
| USDT | 200 | 925 |
| USDC | 200 | 199 |
| DAI | 200 | 20 |

The two tables include addresses that got their shields back. Without those that received at least 90% back, trees 0 to 4 have at most 5,984, 4,642, 2,929, 2,950 and 2,285 addresses. Tree 5 has 575, of them 290 in the format below. On 1 January 2027, at [block 26,755,402](https://etherscan.io/block/26755402), these two were 580 and 295.

RailOxide shields ETH [through a fresh account](https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/crates/wallet-ops/src/public_wallet/native_shield.rs#L1-L6) that runs the adapter `0x1F74b4339990Db761bC0168F20D294A3a141497e`. RailOxide [states](https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/bins/wallet/src/root/public_action/controls.rs#L27) that the Railway wallet sends the same transaction. Of the 629 addresses, 300 shielded this way. The others used older adapters, their own account or WETH.

A further 860 transactions spent notes of older trees and created new ones in tree 5. Of these, 310 unshield only other tokens. The chain does not show the owners and amounts of the other 550. The page leaves them out. Of 1,435 unshields of at least 0.1 WETH since the tree started, 1,273 name tree 5 alone. Six days earlier, at block 26,704,800, the count was 464 addresses. Tree 4 took 104 days to fill.

When half full, trees 0 to 4 had 3,042, 2,970, 1,845, 1,634 and 1,512 depositors of at least 0.1 WETH. These five figures still include shields that returned private notes.

## Parts of the screening list

RailOxide proves that a note stands in the PPoI list. The proof names one part of the list, 65,536 entries long. The broadcaster, the PPoI node and the operator of the list see it. On 31 December 2026 all deposits in note tree 5 stood in the seventh part, which told these parties no more than the tree does. The eighth part opens around 8 January 2027 and starts empty.

If a note is entered twice, RailOxide uses the later place. An old deposit entered again in a new part would stand there without its crowd. We searched the signed copy that RailOxide loads from IPFS:

1. Open the manifest at `/ipns/k51qzi5uqu5dkrtrukbpsi4pbdfphcrceqgujgft1fxaa4lfgrdp46f4mk7qdq`. For Ethereum and the list key that starts with `0xefc6`, load the catalog, its chunks and the current tail. Compare each file with its SHA-256.
2. Skip the header of each file and read records of 97 bytes. The first 32 bytes name the note.
3. Look for names that occur twice.

On 1 January 2027 the copy held 451,041 entries. One name occurs twice, as entry 0 and entry 11,640, both in the first part. On 31 December every shield in the parts four to seven matched a `Shield` event of the pool.

The PPoI node could give a single request another answer than this copy.

## Reproduce the count

1. Read `Shield` events (topic `0x3a5b9dc26075a3801a6ddccf95fec485bb7500a91b44cec1add984c21ee6db3b`) and `Unshield` events of the [pool](https://etherscan.io/address/0xFA7093CDD9EE6932B4eb2c9e1cde7CE00B1FA4b9#code) up to the pinned block. Drop zero amounts. Earlier event formats, used until block 16,788,910, are not counted.
2. Drop each shield whose transaction also emits `Nullified`. It returns notes that were already private.
3. Take the transaction sender as the depositor. Count distinct depositors with one shield of at least the amount, after the fee. For recent activity, keep shields from block 26,050,748 onward.
4. Find where ETH unshields went from the internal transactions of `0x4025ee6512dbbda97049bcf5aa5d38c54af6be8a`, `0xac9f360ae85469b27aeddeafc579ef2d052ad405` and `0xc3f2c8f9d5f0705de706b1302b7a039e1e11ac88`.
5. To find what came back, add up the WETH an address shielded into all trees, after the fee. Compare it with the WETH and ETH that the address received from the pool and the three contracts above. For unshields since block 26,595,559 also follow ETH that the receiving account pays on in the same transaction.
6. Read the tree number from each `Shield` event and from `Nullified` for each spend. Count the depositors per tree by the value in the event, after the fee. For notes moved into tree 5, count transactions that name an older tree and also emit `Transact` or `Shield`. Leave out those whose `Unshield` events name only other tokens. A shield has RailOxide's format if its transaction has type 4, authorizes the adapter above and calls `execute` on an account other than the sender.
7. For the other tokens sum shields and unshields per address. Drop addresses where `10 × unshielded ≥ 9 × shielded`, for WETH with the sums of step 5.
