# Addresses linked to Cloaked

By the end of 24 December 2026, 7,075 distinct addresses had paid the [fee Safe](https://etherscan.io/address/0x145444c66A32A0464059D400Dc488CCf4704f9B5), which has the same address on every chain.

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

On Ethereum alone the count was 2,631 addresses on 29 October 2026. Payers on Robinhood Chain are not counted.

## Limits of the count

It counts addresses. Cloaked gives an account a new address for each payment, and one account can own many of the 7,075. The chain does not show which addresses share an owner unless they spend together. Joining addresses that paid the fee in one transaction leaves 1,708 groups on Ethereum. Six of the Ethereum addresses are contracts such as the Privacy Pools Entrypoint. Accounts with an EIP-7702 delegation do not count as contracts here.

We count ten addresses as one user where an app gives each user many. That makes about 700 users.

Addresses that have never paid a fee are missing from the count.
