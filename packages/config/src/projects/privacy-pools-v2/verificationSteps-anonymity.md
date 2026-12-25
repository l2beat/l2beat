# Crowd at 0.1 ETH

At [Ethereum block 26,696,515](https://etherscan.io/block/26696515) on 23 December 2026, 201 addresses had deposited at least 0.1 ETH. This leaves out addresses that got at least 90% of their funds back.

| Asset | Deposit of at least | Depositing addresses | Without round trips |
| --- | --- | ---: | ---: |
| ETH | 0.1 ETH | 224 | 201 |
| ETH | 1 ETH | 111 | 99 |
| ETH | 10 ETH | 25 | 22 |
| USDC | 200 USDC | 142 | 134 |
| USDT | 200 USDT | 52 | 47 |

All of these deposits fall in the last 90 days.

## Count the addresses

1. Read the `Deposited` events of the [PoolVault](https://etherscan.io/address/0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed#code) up to the pinned block. Drop a deposit when its transaction also emits `Transacted`. That is a swap of private notes.
2. Take the transaction sender as the depositor. For an ERC-4337 transaction take the sender in `UserOperationEvent`.
3. Take `_underlyingIn` from the router's `Deposited` event. Without that event, call `convertToAssets` on the share token at the deposit block. Count distinct depositors with one deposit of at least the row's amount.
4. For each address sum its deposits and what came back through the events below. Leave out an address that got back at least 90%.

| Event | Contracts |
| --- | --- |
| `Relayed`, `RelayedBatch` | `0x01a8fa4dbb60187ad8d3c3d08e7fb8c14198a461` |
| `Ragequit` | PoolVault |
| `WithdrawnToUnderlying` | `0x77613d670bb9fd48a9898d0eac8ebf21b566f960`, `0xe76e793d776c1e207ad7a7fa7c57d27420d85110`, `0x13a0b86bac3e0c29bd64fed7bcd2ee84f371f41c` |

The count is an upper bound. Only approved deposits give cover. The approved list holds hashes of private labels and decoys, which hides how many deposits it approves. One person can use several addresses.

## Choice of asset

Up to the pinned block 1,999 transactions spent private notes. 1,008 withdrew ETH, the largest group. 78 swapped into another pool asset.
