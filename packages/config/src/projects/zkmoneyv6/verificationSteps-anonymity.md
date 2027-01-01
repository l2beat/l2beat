# Crowd at 200 DAI

## Trace the depositors

Use an Ethereum archive node and stop at [block 26,746,549](https://etherscan.io/block/26746549), the last one before 31 December 2026, 00:00 UTC.

1. Read every DAI `Transfer` into the [portal](https://etherscan.io/address/0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042#code).
2. Check the code of each sender. A minimal proxy of a `DepositSIPA`, `RegistrationSIPA` or `AddPasskeySIPA` implementation is a deposit address. Take the senders of DAI, USDC and USDT to it as the depositors. Any other sender is itself the depositor.
3. Skip the swap pools [`0xbEbc…F1C7`](https://etherscan.io/address/0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7) and [`0xf6e7…3042`](https://etherscan.io/address/0xf6e72Db5454dd049d0788e411b06CfAF16853042) as well as zk.money's own executors, the clones of its escrows and its [adapter](https://etherscan.io/address/0xaa863753bcf0ebbff099c4e668612b11d3fbcaf2#code), which moves savings back into DAI. [`discovered.json`](./discovered.json) names the executors and the escrow implementations. Skip the zero address too. It marks USDC bridged from another chain. 13 deposit addresses received at least 200 USDC this way, ten of them through one contract on OP Mainnet. They could add up to 13 depositors.
4. List deposits from the [migration contract](https://etherscan.io/address/0x70E9c762B02Ec645DF4BC2456271805cba80126c) apart. They bring balances from Aztec v5 and name no funder.
5. Count the distinct depositors with one deposit of at least 200 DAI, measured as it arrives in the portal. Leave out each address that received at least 90% of its deposits back. Withdrawals reach users through the executors. Read the DAI, USDC and USDT transfers out of them.

| Depositors of DAI | Count |
| --- | --- |
| At least 200 | 92 |
| At least 2,000 | 37 |
| Any amount | 294 |

The table leaves out 16 addresses that got 90% back, one of them a depositor of at least 200 DAI. Another 355 deposits came from v5, 30 of them of at least 200 DAI. The portal took its first deposit on 26 October 2026, which makes the count of the last 90 days the same.

The figures count addresses, not people. We join depositors whose first ETH came from the same personal wallet, which can be a depositor itself. Such a wallet has at most 5,000 transactions and no code except an EIP-7702 delegation. This leaves 84 of the 92. An address without ETH counts by its first token. We leave out NEAR Intents as a funder, since it serves strangers. On the other side, ten of the 92 have more than 5,000 transactions, as exchanges do. They paid into about 30 deposit addresses of that size, perhaps for as many users. Amounts and timing can narrow the set for an individual withdrawal.

## Chart on the page

The chart traces each deposit to the address that funded it. It leaves out deposits without a single traceable funder and counts each migration from v5 as one depositor. Moves out of savings do not count, because the mover already holds funds in zk.money.
