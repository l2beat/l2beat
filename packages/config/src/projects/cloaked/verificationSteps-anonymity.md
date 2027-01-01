# Addresses linked to Cloaked

By the end of 24 December 2026, 7,075 distinct addresses had paid the [fee Safe](https://etherscan.io/address/0x145444c66A32A0464059D400Dc488CCf4704f9B5), which has the same address on every chain. On BNB Chain no Safe is deployed there yet.

| Chain | Last block | Addresses |
| --- | ---: | ---: |
| Ethereum | 26,703,669 | 3,035 |
| Base | 74,832,121 | 2,448 |
| BNB Chain | 141,308,838 | 1,305 |
| Arbitrum One | 536,431,624 | 439 |
| OP Mainnet | 161,279,011 | 83 |

An address that paid on several chains counts once in the total. The rows sum to 7,310.

Cloaked creates the same kind of address for every chain. An Ethereum address can belong to any of these users.

## Count the addresses

1. Read every internal ETH transfer to the fee Safe. On Etherscan this is the `txlistinternal` query for `0x145444c66A32A0464059D400Dc488CCf4704f9B5`.
2. Read every token transfer to the Safe with the `tokentx` query.
3. Drop transfers of zero, failed calls and transfers after the pinned block.
4. Count the distinct senders across both lists.

Etherscan's API serves Base, BNB Chain and OP Mainnet only with a paid key.

On Ethereum alone the count was 2,631 addresses on 29 October 2026. Robinhood Chain is missing from the table. There 814 addresses had paid by block 146,008,659 of that chain, which would make the total 7,852.

## From addresses to users

Cloaked gives an account a new address for each payment. One account can own many of the 7,075. On 31 December 2026 we joined the addresses that share an owner.

1. Decode the `execute` calls of the [Orchestrator](https://etherscan.io/address/0x36A7Cd5b1F475122A2b52580FC8e170A2Cd312eF) contract. 4,869 of the 6,855 fee-paying transactions call it. Each holds one or more signed payments.
2. Join addresses that pay together in one transaction. Then take the last signed payment of the transaction. If it holds several calls and ends with a transfer to anyone but the fee Safe, join its address with the recipient. Cloaked puts the change there. This leaves 2,377 groups.
3. For the address of each group that paid a fee first, look up who sent the first ETH or tokens. The explorer answered for 2,354 groups.
4. Join groups with the same funder, unless it is a contract or has sent more than 5,000 transactions. This leaves 1,906 groups.

Of the 1,906 groups, 610 got their first funds from a wallet of modest use. We count them as separate users. For the other 1,296 the source is an exchange, a bridge, a pool, another contract or unknown. The chain does not show how many users stand behind them.

The [methodology](https://ethbeat.org/publications/privacy-methodology) counts ten addresses as one user where each payment uses a new one. That gives about 700, between 610 and 1,906.

## Limits of the count

One person can use several wallets. A payer who funds two Cloaked users joins them into one. Addresses that have never paid a fee are missing. Six of the Ethereum addresses are contracts such as the Privacy Pools Entrypoint.
