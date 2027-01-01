# Crowd at 0.1 ETH

At [Ethereum block 26,751,900](https://etherscan.io/block/26751900) on 31 December 2026, 1,439 addresses with an approved deposit could have made a 0.1 ETH withdrawal. This leaves out addresses that got at least 90% of their funds back.

| Deposit of at least | Depositing addresses | In the last 90 days | Without round trips | Of those, approved |
| --- | ---: | ---: | ---: | ---: |
| 0.1 ETH | 2,287 | 129 | 1,452 | 1,439 |
| 1 ETH | 527 | 73 | 464 | 459 |
| 10 ETH | 76 | 5 | 73 | 71 |

Without round trips, the [USDC pool](https://etherscan.io/address/0xb419c2867ab3cbc78921660cb95150d95a94ce86) had 322 addresses at 200 USDC and the [USDT pool](https://etherscan.io/address/0xe859c0bd25f260baee534fb52e307d3b64d24572) 266 at 200 USDT.

A withdrawal spends one note and leaves change under the same deposit label. A large deposit can fund many smaller withdrawals. The [withdrawal circuit](https://github.com/0xbow-io/privacy-pools-core/blob/a80836a47451e662f127af17e11430ffa976c234/packages/circuits/circuits/withdraw.circom) cannot combine deposits.

## Count the addresses

1. Read the [ETH pool's](https://etherscan.io/address/0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB#code) `Deposited`, `Withdrawn` and `Ragequit` events from block 22,153,713 to the pinned block. Read `WithdrawalRelayed` from the [Entrypoint](https://etherscan.io/address/0x6818809EefCe719E480a7526D76bD3e561526b46#code).
2. Count distinct `_depositor` addresses with one deposit of at least the row's amount. The 90-day column starts at block 26,106,281.
3. For each address sum its deposits. Sum what came back through a ragequit, a relayed withdrawal to it or a direct withdrawal. Leave out an address that got back at least 90%.
4. Take the IPFS identifier from the last `RootUpdated` event, `bafybeibs2ii6kcf763ab3x2alxvqru5c4nix3fv2chmikg2hsjqt2y7qw4` in block 26,751,798. The first array of the file lists 7,554 labels for all pools. The other arrays are tree hashes. For the last column keep deposits whose `_label` is in the file and has no ragequit.

The counts are upper bounds. A deposit may already be spent, which the pool hides. One person can use several addresses. We join depositors whose first ETH came from another depositor or from the same personal wallet. Such a wallet has no code and at most 5,000 transactions. This leaves 1,371 of the 1,439.

Ambire [added the pools](https://github.com/AmbireTech/extension/releases/tag/v7.0.0) on 1 December 2026. From block 26,534,063 on, the ETH pool took 124 of its 5,876 nonzero deposits. All others came from other apps.

## Depositors since wallet signatures

The website can derive a recovery phrase from [a wallet signature](https://github.com/0xbow-io/privacy-pools-website/blob/4ffb99bf822142c1b49d99eb992e87294ba6fa06/src/utils/walletSeed.ts#L35-L78). Whoever computes the wallet's private key can repeat the signature and open the account. The [first version](https://github.com/0xbow-io/privacy-pools-website/commit/7dfc88f195a172850d2281cca2aef0a2fd43953c) dates from 12 September 2025. Before that day the website generated every phrase at random.

Take the 1,439 addresses from the table. Compare the blocks of their deposits of at least 0.1 ETH with block 23,343,260, the first of that day.

| Approved deposit of at least 0.1 ETH | Addresses |
| --- | ---: |
| Before 12 September 2025 | 695 |
| Only since then | 744 |

The chain does not show how an account got its phrase. The second row is the largest number that can drop out of the crowd this way.

## The count in Ambire

Ambire shows how many deposits cover a withdrawal. It counts approved deposits [without a ragequit](https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/src/libs/privacyPools/poolStats.ts#L197-L220) from the [last 90 days](https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/src/libs/privacyPools/poolStats.ts#L241-L257) that are large enough. We applied this rule to the events above.

| Withdrawal | Deposits on 31 December 2026 | Below 50 from |
| --- | ---: | --- |
| 0.1 ETH | 167 | 20 February 2027 |
| 1 ETH | 96 | 29 January 2027 |

The dates assume 12 seconds per block and no new deposits. Each deposit leaves the count 90 days after its block.

## Choice of amount

0.1 ETH is the most frequent exact withdrawal amount since launch. It accounted for 1,365 of 7,955 nonzero withdrawals up to the pinned block. Another 1,077 reached at least 1 ETH. Only nine reached 20 ETH.

Up to the same block the ETH pool had 8,322 withdrawals. 84 of them went through the paymaster of the Kohaku library, [`0xe06CB96C…1308`](https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/src/consts/privacyPools.ts#L82-L93). Count the pool's `Withdrawn` events. In these 84, `_processooor` is the library's adapter for the ETH pool, `0x521F578Ac6E894939364Dc27c7e6978Ecf7b7926`.
