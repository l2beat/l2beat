# Crowd at 200 DAI

## Trace the depositors

Use an Ethereum archive node. The portal has taken no deposit since it froze on 26 October 2026. We counted up to [block 26,696,515](https://etherscan.io/block/26696515).

1. Read every DAI `Transfer` into the [portal](https://etherscan.io/address/0xdf410ad448A0f7165181FBdB32f8896f4a0d9449#code).
2. Check the code of each sender. A minimal proxy of a `DepositSIPA` or `RegistrationSIPA` implementation is a deposit address. Take the senders of DAI, USDC and USDT to it as the depositors. Any other sender is itself the depositor.
3. Skip the swap pools [`0xbEbc…F1C7`](https://etherscan.io/address/0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7) and [`0xf6e7…3042`](https://etherscan.io/address/0xf6e72Db5454dd049d0788e411b06CfAF16853042) as well as zk.money's own executors and the clones of its escrows. [`discovered.json`](./discovered.json) names the executors and the escrow implementations. Skip the zero address too. It marks USDC bridged from another chain, which has no depositor on Ethereum.
4. Count the distinct depositors with one deposit of at least 200 DAI. Leave out each address that received at least 90% of its deposits back. Withdrawals reach users through the executors. Read the DAI, USDC and USDT transfers out of them.

| Depositors of DAI | Count |
| --- | --- |
| At least 200 | 61 |
| At least 200, without returned deposits | 60 |
| At least 2,000 | 13 |
| Any amount | 701 |

The figures count addresses, not people. One user may have deposited from several addresses. Amounts and timing can narrow the set for an individual withdrawal.
