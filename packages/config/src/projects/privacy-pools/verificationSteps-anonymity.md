# Crowd at 0.1 ETH

At [Ethereum block 26,696,515](https://etherscan.io/block/26696515) on 23 December 2026, 1,438 addresses with an approved deposit could have made a 0.1 ETH withdrawal. This leaves out addresses that got at least 90% of their funds back.

| Deposit of at least | Depositing addresses | In the last 90 days | Without round trips | Of those, approved |
| --- | ---: | ---: | ---: | ---: |
| 0.1 ETH | 2,285 | 143 | 1,451 | 1,438 |
| 1 ETH | 525 | 79 | 462 | 457 |
| 10 ETH | 76 | 8 | 73 | 71 |

Without round trips, the [USDC pool](https://etherscan.io/address/0xb419c2867ab3cbc78921660cb95150d95a94ce86) had 321 addresses at 200 USDC and the [USDT pool](https://etherscan.io/address/0xe859c0bd25f260baee534fb52e307d3b64d24572) 266 at 200 USDT.

A withdrawal spends one note and leaves change under the same deposit label. A large deposit can fund many smaller withdrawals. The [withdrawal circuit](https://github.com/0xbow-io/privacy-pools-core/blob/a80836a47451e662f127af17e11430ffa976c234/packages/circuits/circuits/withdraw.circom) cannot combine deposits.

## Count the addresses

1. Read the [ETH pool's](https://etherscan.io/address/0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB#code) `Deposited`, `Withdrawn` and `Ragequit` events from block 22,153,713 to the pinned block. Read `WithdrawalRelayed` from the [Entrypoint](https://etherscan.io/address/0x6818809EefCe719E480a7526D76bD3e561526b46#code).
2. Count distinct `_depositor` addresses with one deposit of at least the row's amount. The 90-day column starts at block 26,050,748.
3. For each address sum its deposits. Sum what came back through a ragequit, a relayed withdrawal to it or a direct withdrawal. Leave out an address that got back at least 90%.
4. Take the IPFS identifier from the last `RootUpdated` event, `bafybeignnx4oxe7253thnfzy3rsejhskrzoybzzr34psekew3u2qfyjwuy` in block 26,695,451. The file lists 7,521 labels for all pools. For the last column keep deposits whose `_label` is in the file and has no ragequit.

The counts are upper bounds. A deposit may already be spent, which the pool hides. One person can use several addresses.

## Choice of amount

It is the most frequent exact withdrawal amount since launch. It accounted for 1,360 of 7,847 nonzero withdrawals up to [block 26,670,654](https://etherscan.io/block/26670654). Another 1,053 reached at least 1 ETH. Only nine reached 20 ETH.
