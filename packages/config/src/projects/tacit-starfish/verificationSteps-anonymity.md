# Crowd at 0.1 ETH

## Count the depositors of an asset

Use an Ethereum archive node and stop at [block 26,746,549](https://etherscan.io/block/26746549), the last one before 31 December 2026, 00:00 UTC.

1. Read every `Deposited(bytes32,uint256,uint256,bytes32,address,address)` event of the [chain contract](https://etherscan.io/address/0x000000000000001a8f86d612db457d7c0252a282#code). The depositor is `refund`, the address that paid. Take `amount`, not `shares`. It has 8 decimals. `tokenOf` shows that asset 1 is ETH, 3 is DAI and 4 is wstETH.
2. Count the distinct depositors with one deposit of at least 0.1 ETH, 0.1 wstETH or 200 DAI.
3. Read every `Withdrawn(bytes32,address,uint256)` event, with 18 decimals, and every `Reclaimed(bytes32,address,uint256)` event, with 8. The second returns a deposit that no block took in.
4. Sum deposits and withdrawals per address and asset. Leave out each address that received at least 90% of its deposits back.

| Asset | Depositors | Without returned deposits | With ten times the amount | With any amount |
| --- | --- | --- | --- | --- |
| ETH | 73 | 64 | 46 | 178 |
| wstETH | 25 | 21 | 12 | 39 |
| DAI | 18 | 18 | 11 | 28 |

The last two columns include returned deposits. The chain launched on 16 December 2026, which makes the count of the last 90 days the same.

The figures count addresses, not people. We join depositors whose first ETH came from another depositor or from the same personal wallet. Such a wallet has no code and at most 5,000 transactions. This leaves 62 of the 64 for ETH. On 1 January 2027, at [block 26,755,389](https://etherscan.io/block/26755389), 69 addresses had such an ETH deposit and 67 remain after joining. Amounts and timing can narrow the set for an individual withdrawal.

## After a break of elliptic curves

A break of secp256k1 opens accounts made from a wallet signature. Accounts from 24 words stay closed. The contract does not show how an account was made.

The public source of tacit.wei offers 24 words since [22 December 2026, 13:08 UTC](https://github.com/z0r0z/tacit/commit/c2316c3e71), [block 26,686,141](https://etherscan.io/block/26686141). The page with it went onchain a day later. Of the 64 ETH depositors above, 28 made no deposit of at least 0.1 ETH after that block. The other 36 may have used either kind of account. At block 26,755,389 these were 28 and 41 of 69.
