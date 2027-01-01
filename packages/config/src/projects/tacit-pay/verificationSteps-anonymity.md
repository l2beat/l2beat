# Crowd at 0.1 ETH

At [Ethereum block 26,746,549](https://etherscan.io/block/26746549) on 30 December 2026, 12 addresses had deposited at least 0.1 ETH in a way that fits a withdrawal from anon.wei. In the whole pool it was 56. Both figures leave out addresses that got at least 90% of their funds back.

| Deposits | At least | Depositing addresses | Without round trips |
| --- | --- | ---: | ---: |
| anon.wei pattern | 0.1 ETH | 12 | 12 |
| anon.wei pattern | any amount | 55 | 48 |
| Whole pool | 0.1 ETH | 96 | 56 |
| Whole pool | 1 ETH | 58 | 21 |

The pool opened on 27 September 2026. All but 10 of its 1,247 deposits fall within the last 90 days.

## Wallet patterns

A transaction can create two notes. [anon.wei fills an unused output](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/dapp/page.html#L2685-L2691) with a note of zero value. [tacit.finance](https://github.com/src-company/tacit/blob/389dd680cf18541eca1c0de922368fde2f5596f5/dapp/evm-pool-wallet.js#L934) leaves it empty, which anyone can see onchain. tacit.wei also fills both outputs and is part of the count.

Sweeps of deposit addresses use one output in every wallet. They count as well, because the account behind them could withdraw with anon.wei. We assume that a tacit.finance user also withdraws with tacit.finance.

## Count the addresses

1. Read the [pool's](https://etherscan.io/address/0x000000c2A20657CE25f2Ba99737933D031AFBEE9#code) `Transact` events from block 26,069,245 to the pinned block. The sign of `extAmount` splits the 2,958 events into 1,247 deposits, 1,288 withdrawals and 423 transfers inside the pool.
2. Keep deposits with two nonzero output leaves. There are 116 of them. Add the 33 sweeps.
3. Take the transaction sender as the depositor. For a bundled deposit follow the calls through the entry point to the account that funded it.
4. For a sweep, match the [router's](https://etherscan.io/address/0x0000006c96afa6f1cd4df8fe19bc0d8b6a6cd7b5#code) `Received` and `DepositBoxCompleted` events. Count whoever paid the deposit address since its last sweep. Leave out refunds from other deposit addresses and payouts from Tornado Cash, its paymaster `0xb0ffcdc890e969579d348f519a9c3920c2dd04a5` and the pools `0x000000000ed1eabd231be41d93b719056f7febfc` and `0x0155358241411db868ba714ae7c83a27087e3d6e`.
5. Count distinct depositors with one deposit of at least the row's amount.
6. For each address sum its deposits. Sum the withdrawals to it or to a contract it called in the same transaction. Leave out an address that got back at least 90%.

The counts are estimates. One person can use several addresses. We join depositors whose first ETH came from another depositor or from the same personal wallet. This turns the 56 addresses into 46 users and the 12 into 10. Some depositors are missing: four users who combine smaller deposits, people paid inside the pool and the accounts behind seven sweeps of at least 0.1 ETH. Those sweeps were paid from Tornado Cash or another pool named in step 4. Amounts and timing can narrow the set for a single withdrawal.
