# Crowd at 0.1 ETH

At [Ethereum block 26,752,000](https://etherscan.io/block/26752000) on 31 December 2026, 26,134 addresses could have made a 0.1 ETH withdrawal. This leaves out addresses that got at least 90% of their notes back.

| Pool | Depositing addresses | In the last 90 days | Without round trips | Notes still in the pool |
| --- | ---: | ---: | ---: | ---: |
| 0.1 ETH | 28,121 | 2,276 | 26,134 | 6,647 |
| 1 ETH | 30,840 | 1,583 | 29,033 | 3,994 |
| 10 ETH | 25,908 | 1,142 | 24,069 | 1,858 |
| 100 ETH | 10,816 | 680 | 9,865 | 1,746 |

At block 26,696,515 on 23 December 2026 the largest token pool, 10,000 DAI, had 1,178 depositing addresses without round trips. Pools for 100 DAI, USDC or USDT had between 246 and 632.

Five more ETH pools from 0.01 to 30 ETH, deployed in 2026, run the same code. No vote has added them to the router's list. The app does not offer them and few deposits use them.

## Count the addresses

1. Take the pool addresses from the [InstanceRegistry](https://etherscan.io/address/0xB20c66C4DE72433F3cE747b58B86830c459CA911#code).
2. Read each pool's `Deposit` events (topic `0xa945e51eec50ab98c161376f0db4cf2aeba3ec92755fe2fcd388bdbbb80ff196`) and `Withdrawal` events (topic `0xe9e508bad6d4c3227e881ca19068f099da81b5164dd6d62b2eaf1e8bc6c34931`) from block 9,116,966 to the pinned block.
3. Take the sender of each deposit transaction as the depositor. Count distinct senders. The 90-day column starts at block 26,106,381.
4. Count the notes that each address deposited and the withdrawals sent to it. Leave out an address when it got back at least 90% of its notes.
5. For the last column subtract the number of withdrawals from the number of deposits.

One person can use several addresses. Timing can narrow the set for a single withdrawal.

## While others leave

On 6 December 2026 the Ethereum Foundation [recommended](https://blog.ethereum.org/2026/12/06/bn254-security-warning) that users withdraw. From block 26,567,425 on that day to block 26,752,000, 2,728 withdrawals left the 0.1 ETH pool. Its crowd grew from 25,657 to 26,134 addresses.

An address drops out only when it takes its own deposits back. 569 of these withdrawals went to an address that had deposited in the same pool.

## After a break of elliptic curves

A deposit is a [Pedersen hash](https://github.com/tornadocash/circomlib/blob/c372f14d324d57339c88451834bf2824e73bbdbc/circuits/pedersen.circom) on the curve Baby Jubjub. It hides a 248-bit nullifier and a 248-bit secret. A withdrawal publishes a Pedersen hash of the nullifier alone. Whoever can compute discrete logarithms on this curve learns the nullifier's part and subtracts it from any deposit.

The rest must be the hash of some 248-bit secret. The curve group has r ≈ 2.74 × 10⁷⁵ elements, and the 2²⁴⁸ secrets cover 1 − e^(−2²⁴⁸/r) ≈ 15.2% of them. An unrelated deposit therefore still fits a withdrawal with a chance of 15.2%.

A note backup in an [`EncryptedNote`](https://etherscan.io/address/0xd90e2f925DA726b50C4Ed8D0Fb90Ad053324F31b#code) event opens as well. Read the event from this router and its predecessors `0x722122dF12D4e14e13Ac3b6895a86e84145b6967` and `0x905b63Fff465B9fFBF41DeA908CEb12478ec7601`. Skip notes of one byte. Its deposit then covers no one else. The table counts addresses with at least one deposit whose event carries no backup. 3,334 of the 81,163 deposits in the 0.1 ETH pool have one.

| Pool | Addresses | With a deposit not backed up | Expected to still fit |
| --- | ---: | ---: | ---: |
| 0.1 ETH | 26,134 | 24,903 | 3,795 |
| 1 ETH | 29,033 | 27,329 | 4,164 |
| 10 ETH | 24,069 | 22,670 | 3,454 |
| 100 ETH | 9,865 | 9,524 | 1,451 |

The figure counts one deposit per address. Addresses with several deposits fit more often. Counting every deposit of an address, about 7,960 addresses fit in the 0.1 ETH pool. Comparing several withdrawals of one user can narrow the set further.
