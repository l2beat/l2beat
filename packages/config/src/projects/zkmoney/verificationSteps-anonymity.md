# Crowd at 200 DAI

## Trace the depositors

Use an Ethereum archive node. The portal has taken no deposit since it froze on 26 October 2026. We counted refunds up to [block 26,754,032](https://etherscan.io/block/26754032) on 1 January 2027.

1. Read every DAI `Transfer` into the [portal](https://etherscan.io/address/0xdf410ad448A0f7165181FBdB32f8896f4a0d9449#code).
2. Check the code of each sender. A minimal proxy of a `DepositSIPA` or `RegistrationSIPA` implementation is a deposit address. Take the senders of DAI, USDC and USDT to it as the depositors. Any other sender is itself the depositor.
3. Skip the swap pools [`0xbEbc…F1C7`](https://etherscan.io/address/0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7) and [`0xf6e7…3042`](https://etherscan.io/address/0xf6e72Db5454dd049d0788e411b06CfAF16853042) as well as zk.money's own executors and the clones of its escrows. [`discovered.json`](./discovered.json) names the executors and the escrow implementations. Skip the zero address too. It marks USDC bridged from another chain, which has no depositor on Ethereum.
4. Leave out deposits that were visibly refunded. A `WithdrawalOrRefund` event with flow 2 pays out one deposit in its original amount. We found 214 of them. If at least as many refunds as deposits show an amount, all deposits of that amount are gone.
5. Add up what remains for each depositor. One refund can combine several notes.
6. Leave out each address that received at least 90% of its deposits back. Withdrawals reach users through the executors. Read the DAI, USDC and USDT transfers out of them.
7. Merge depositors whose first ETH came from the same personal wallet, one without code and with at most 5,000 transactions.

| Depositors with at least 200 DAI in total | Count |
| --- | --- |
| Ever | 63 |
| After visible refunds of deposits | 55 |
| Without returned deposits | 53 |
| With merged funders | 49 |

One of the 49 is an exchange wallet that paid into two deposit addresses. If they belong to two customers, the count is 50. Every further visible refund lowers it. People who got DAI inside zk.money are not counted.

Amounts and timing can narrow the set for an individual refund.
