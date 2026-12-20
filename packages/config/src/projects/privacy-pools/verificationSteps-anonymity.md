# How withdrawal size narrows the Privacy Pools v1 ETH set

A withdrawal spends one note and leaves change under the same deposit label. A large deposit can fund many smaller withdrawals. The [withdrawal circuit](https://github.com/0xbow-io/privacy-pools-core/blob/a80836a47451e662f127af17e11430ffa976c234/packages/circuits/circuits/withdraw.circom) cannot combine deposits.

## What could fund a withdrawal on 20 December 2026?

At [Ethereum block 26,670,654](https://etherscan.io/block/26670654), the approved list included 5,722 ETH deposits. Removing 246 that had already exited publicly left 5,476 candidates before filtering by amount.

| Amount leaving the pool, including fees | Possible deposits, at most | Distinct depositing addresses | Of those, addresses with a qualifying deposit in the last 90 days |
| --- | ---: | ---: | ---: |
| 0.01 ETH | 5,419 | 3,681 | 579 |
| 0.1 ETH | 2,959 | 2,151 | 134 |
| 0.5 ETH | 1,004 | 614 | 83 |
| 1 ETH | 788 | 474 | 74 |
| 2 ETH | 419 | 262 | 52 |
| 10 ETH | 96 | 71 | 11 |
| 20 ETH | 30 | 27 | 0 |

These are ceilings. A deposit may already be partly or fully spent. Private withdrawals hide which label to debit. One person can use several addresses and a contract can represent multiple users. The recent column measures activity. Older notes remain eligible.

## How common are these withdrawals?

The rating uses 0.1 ETH, the most frequent exact withdrawal amount since launch. It accounted for 1,360 of 7,847 nonzero withdrawals. Another 1,053 reached at least 1 ETH, including 382 of exactly 1 ETH. In the last 90 days, 0.01 ETH was more common than 0.1 ETH (100 withdrawals against 77). Of 1,528 nonzero withdrawals in that period, 224 reached at least 1 ETH. Only nine withdrawals reached 20 ETH over the pool’s lifetime.

Larger withdrawals can have much less cover than the rating suggests. Even counting all earlier ETH deposits regardless of approval, no withdrawal of 1 ETH or more had 1,000 candidates. Every withdrawal of at least 20 ETH had fewer than 50.

## Reproduce the counts

1. [Rebuild the pool and approval trees](./verificationSteps-recovery.md#check-the-two-trees-on-ethereum) at the pinned block. Order the [ETH pool’s events](https://etherscan.io/address/0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB#code) by block and log index. Keep amounts in wei.
2. For the table, take each `Deposited` whose `_label` appears in the approved list and has no `Ragequit` with that label. This removes other assets and list entries without a matching deposit. Of 328 ragequits, 246 intersect the list.
3. Keep deposits whose credited `_value` is at least the row amount. Count labels and distinct `_depositor` addresses. Repeat the address count after restricting deposits to [block 26,024,956](https://etherscan.io/block/26024956) onward, exactly 90 days before the observation.
4. For withdrawal frequency, use `Withdrawn._value` before the [Entrypoint](https://etherscan.io/address/0x6818809EefCe719E480a7526D76bD3e561526b46#code) pays the relayer. Exclude 360 zero-value events from the 8,207 withdrawals.
5. For the historical upper bound, start with an empty map. Add each deposit by label and delete each label at its ragequit. At each withdrawal, count entries large enough to cover it. Skip the approval filter here because approvals change over time. The largest count for a withdrawal of at least 1 ETH was 789. Even before removing ragequits, only 33 deposits ever reached 20 ETH.
