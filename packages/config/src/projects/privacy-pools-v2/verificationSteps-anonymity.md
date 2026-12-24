# How many addresses share a Privacy Pools v2 withdrawal?

At [Ethereum block 26,696,515](https://etherscan.io/block/26696515) on 23 December 2026, 184 addresses had deposited at least 0.1 ETH. This leaves out addresses that got at least 90% of their funds back.

| Asset | Deposit of at least | Depositing addresses | Without round trips |
| --- | --- | ---: | ---: |
| ETH | 0.1 ETH | 206 | 184 |
| ETH | 1 ETH | 94 | 82 |
| ETH | 10 ETH | 13 | 12 |
| USDC | 200 USDC | 140 | 132 |
| USDT | 200 USDT | 52 | 47 |

All of these deposits fall in the last 90 days.

## Count the addresses

1. Read the `Deposited` events of the [PoolVault](https://etherscan.io/address/0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed#code) up to the pinned block. Drop a deposit when its transaction also emits `Transacted`. That is a swap of private notes.
2. Take the transaction sender as the depositor. For an ERC-4337 transaction take the sender in `UserOperationEvent`.
3. Convert shares to the underlying asset. Count distinct depositors with one deposit of at least the row's amount.
4. For each address sum its deposits and what came back through `Relayed`, `RelayedBatch`, `WithdrawnToUnderlying` and `Ragequit`. Leave out an address that got back at least 90%.

The count is an upper bound. Only approved deposits give cover. The approval list holds hashes of private labels and decoys, which hides how many deposits it approves. One person can use several addresses.

## Why a withdrawal of ETH

Up to the pinned block 1,999 transactions spent private notes. More than 800 withdrew ETH, the largest group. 78 swapped into another pool asset.
