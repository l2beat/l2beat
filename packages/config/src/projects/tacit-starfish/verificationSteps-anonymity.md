# Checking the Starfish anonymity set

## Count the depositors of an asset

Use an Ethereum archive node and stop at [block 26,696,515](https://etherscan.io/block/26696515), the last one before 24 December 2026, 00:00 UTC.

1. Read every `Deposited(bytes32,uint256,uint256,bytes32,address,address)` event of the [chain contract](https://etherscan.io/address/0x000000000000001a8f86d612db457d7c0252a282#code). The depositor is `refund`, the address that paid. Amounts have 8 decimals.
2. Count the distinct depositors with one deposit of at least 0.1 ETH, 0.1 wstETH or 200 DAI.
3. Read every `Withdrawn(bytes32,address,uint256)` event. Amounts have 18 decimals.
4. Sum deposits and withdrawals per address and asset. Leave out each address that received at least 90% of its deposits back.

| Asset | Depositors | Without returned deposits | With ten times the amount | With any amount |
| --- | --- | --- | --- | --- |
| ETH | 48 | 43 | 32 | 132 |
| wstETH | 21 | 18 | 9 | 35 |
| DAI | 16 | 16 | 10 | 21 |

The chain launched on 16 December 2026, which makes the count of the last 90 days the same.

The figures count addresses, not people. One user may deposit from several addresses. Amounts and timing can narrow the set for an individual withdrawal.
