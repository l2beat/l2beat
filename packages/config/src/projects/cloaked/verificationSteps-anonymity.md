# How many addresses show that they belong to Cloaked?

At [Ethereum block 26,696,515](https://etherscan.io/block/26696515) on 23 December 2026, 3,029 addresses had paid the [fee Safe](https://etherscan.io/address/0x145444c66A32A0464059D400Dc488CCf4704f9B5). In the preceding 90 days 714 addresses paid it.

## Count the addresses

1. Read every internal ETH transfer to the fee Safe. On Etherscan this is the `txlistinternal` query for `0x145444c66A32A0464059D400Dc488CCf4704f9B5`.
2. Read every token transfer to the Safe with the `tokentx` query.
3. Drop transfers of zero, failed calls and transfers after the pinned block.
4. Count the distinct senders across both lists.

The same query at an earlier block returned 2,631 addresses on 29 October 2026.

## What the number proves

It counts addresses. Cloaked gives an account a new address for each payment, and one account can own many of the 3,029. The chain does not show which addresses share an owner unless they spend together. Joining addresses that paid the fee in one transaction leaves 1,704 groups. Six of the addresses are contracts such as the Privacy Pools Entrypoint.

We count ten addresses as one user where an app gives each user many. That makes about 300 users, between the limits of 50 and 1,000.

Addresses that have never paid a fee are missing from the count.
