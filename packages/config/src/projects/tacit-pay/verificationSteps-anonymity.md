# Which deposits look like anon.wei payments?

At [Ethereum block 26,670,654](https://etherscan.io/block/26670654) on 20 December 2026, 56 addresses had funded deposits consistent with anon.wei. Excluding addresses that received at least 90% back leaves 49. The two estimates fall on opposite sides of 50.

## Count the addresses

1. Read the [pool](https://etherscan.io/address/0x000000c2A20657CE25f2Ba99737933D031AFBEE9#code) from deployment at block 26,069,245 through the pinned block. Split its 2,882 `Transact` events by the sign of `extAmount`. There were 1,224 deposits, 1,238 withdrawals and 420 internal transfers.
2. [anon.wei fills unused outputs](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/dapp/page.html#L2685-L2691) with zero-value notes. Both output leaves are nonzero in 116 deposits and 205 withdrawals. Other apps can produce the same pattern.
3. Count each sender of a two-output deposit once. For a direct deposit use the transaction sender. For a bundled deposit follow the calls through the entry point to the account that funded it. This gives 45 addresses.
4. Include the 30 [sweeps](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/dapp/page.html#L3098-L3110), which use one output. Match the [router’s](https://etherscan.io/address/0x0000006c96afa6f1cd4df8fe19bc0d8b6a6cd7b5#code) `Received` and `DepositBoxCompleted` events to the deposit in the same transaction. Trace ETH into each box since its last sweep. Count identifiable funders, excluding pool payouts and refunds from other boxes. This adds 11 addresses after deduplication.
5. For each address, sum all its deposits across both output patterns. Sum withdrawals to that address or to a contract it called in the same transaction. Exclude addresses with withdrawals of at least 90% of deposits. This leaves 39 two-output depositors and 10 additional funders.

A [refund](https://etherscan.io/tx/0xda11325719a7d11d5fc7fec02a46aa78d9d5889343c6972920290766d50cfce8#eventlog) illustrates why the sender matters. The relay called `reclaimDeposit` on one box. The router sent the remainder to a second box, which the relay then [swept](https://etherscan.io/tx/0x16a0a34d6d89d1551c62ceaec7da6fdd84260487e900969a7a8395e72aadfffc). Counting the relay as a new funder would raise the filtered count to 50.

Neither estimate counts people. A user may receive an unrelated payment or use several addresses. Amounts and timing can narrow the set for an individual withdrawal.
