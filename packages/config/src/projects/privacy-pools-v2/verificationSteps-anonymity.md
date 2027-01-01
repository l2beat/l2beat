# Crowd at 0.1 ETH

At [Ethereum block 26,751,900](https://etherscan.io/block/26751900) on 31 December 2026, 229 depositors had deposited at least 0.1 ETH. This leaves out addresses that got at least 90% of their funds back. We join depositors whose first ETH came from another depositor or from the same personal wallet. Such a wallet has no code and at most 5,000 transactions. This leaves 223.

| Asset | Deposit of at least | Depositing addresses | Without round trips |
| --- | --- | ---: | ---: |
| ETH | 0.1 ETH | 252 | 229 |
| ETH | 1 ETH | 128 | 115 |
| ETH | 10 ETH | 30 | 26 |
| USDC | 200 USDC | 162 | 152 |
| USDT | 200 USDT | 58 | 53 |

All deposits of at least these amounts fall in the last 90 days.

## Count the addresses

1. Read the `Deposited` events of the [PoolVault](https://etherscan.io/address/0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed#code) up to the pinned block. Drop a deposit when its transaction also emits `Transacted`. That is a swap of private notes.
2. Take the transaction sender as the depositor. For an ERC-4337 transaction take the sender in `UserOperationEvent`. A deposit moved from v1 names no depositor, since a contract makes it. Its transaction also emits `Withdrawn` of a v1 pool. Count each of them that holds at least 0.1 ETH as one depositor. Up to the pinned block there were three.
3. Take `_underlyingIn` from the router's `Deposited` event. Without that event, call `convertToAssets` on the share token at the deposit block. Count distinct depositors with one deposit of at least the row's amount.
4. For each address sum its deposits and what came back through the events below. Leave out an address that got back at least 90%.

| Event | Contracts |
| --- | --- |
| `Relayed`, `RelayedBatch` | `0x01a8fa4dbb60187ad8d3c3d08e7fb8c14198a461` |
| `Ragequit` | PoolVault |
| `WithdrawnToUnderlying` | `0x77613d670bb9fd48a9898d0eac8ebf21b566f960`, `0xe76e793d776c1e207ad7a7fa7c57d27420d85110`, `0x13a0b86bac3e0c29bd64fed7bcd2ee84f371f41c` |

The count is an estimate. Recipients of private payments are missing. Only approved deposits give cover. The approved list holds hashes of private labels and decoys, which hides how many deposits it approves. One person can use several addresses.

## Choice of asset

Up to the pinned block 2,186 transactions spent private notes. 1,083 took ETH out of the pool, the largest group, without the 26 that swapped ETH into another pool asset. In 101 of them, sent through `0x9e2f1b234953f46c6091636290e9035618ea3c07`, only the relayer was paid, at most 0.0016 ETH, probably its fee for a private payment. 85 swapped into another pool asset.
