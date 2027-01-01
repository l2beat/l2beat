# Users who could have made the same swap

## On the blockchains

The blockchains do not show which app made a swap. From the blockchains alone, your swap back could come from anyone who moved ZEC into the shielded pools.

The count starts on 29 July 2026. On 31 December 2026, 0.2 ZEC cost about 200 dollars.

### Count the transfers

This [Blockchair query](https://api.blockchair.com/zcash/transactions?a=count()&q=time(2026-07-29..2026-12-30),is_coinbase(false),shielded_value_delta(20000000..)) counts transactions that add at least 0.2 ZEC to the shielded pools and mint no block reward. It returned 83,601.

### Estimate the senders

1. Draw 80 random moments in the period. Take the first ten matching transactions after each. Ours gave 794 different transactions.
2. Read the transparent addresses that paid them. Ours were 563 addresses.
3. Count the moments after which each address appears. In our sample 531 addresses appear after one moment and 11 after two.
4. Estimate the addresses the sample missed with the Chao1 formula, 531 × 530 / (2 × 12). Added to the 563 it gives about 12,300, a lower bound. Ten count as one user, which leaves about 1,230. About 1,100 of them paid into Ironwood, [the pool from which Vizor swaps back](https://github.com/chainapsis/vizor-wallet/blob/0f881918f5c7eb2aa99c77a77effe52fe7e0b906/rust/src/wallet/sync/send.rs#L1280-L1296).

### Limits of the estimate

One person can control several addresses. The formula treats all addresses that a sample can miss as equally busy, which keeps the result low. In our sample 21 addresses appear after three or more moments and paid half of the transfers. One of them is the NEAR bridge. Several shield block rewards for mining pools.

We read 40 random transactions of the sample in full. Of these, 36 paid into Ironwood and 4 into the older pool Sapling.

## Vizor's swaps in the public explorer

Intents Technology runs the swap service 1Click. Its [explorer](https://explorer.near-intents.org/?referral=vizor) lists each swap with recipient, amount and time. It names the sender unless the swap was paid from shielded ZEC. It also shows the name of the app and the account that receives the app's fee. On 1 January 2027 we read all 8,728 completed swaps (`status` is `SUCCESS`) made with Vizor between 24 July and 31 December 2026. The pages hold 50 swaps each, as JSON under `initialTransactions.items`. `prevCursor` leads to the next one.

1. Keep swaps into ZEC with `amountOutFormatted` of at least 0.2 since 29 July, the day after the shielded pool Ironwood opened. Vizor swaps back only from this pool. There were 1,418.
2. Count the distinct senders (`quoteTransactions[0].sender`). There were 590, of which 191 sent from Ethereum. The four busiest made 261 of the swaps.
3. Count ten Bitcoin, Litecoin or Dash addresses as one user. There were 137. Leave out the 80 senders that got at least 90% back at the same address. About 390 users remain.

A reader of the explorer knows that a swap back came from Vizor. Anyone who holds ZEC in Vizor can make it, whatever they paid with. We therefore count senders from all chains. People who sent ZEC to Vizor from elsewhere add cover that nobody can count.

## Zodl's swaps in the public explorer

The same explorer lists [Zodl's swaps](https://explorer.near-intents.org/?referral=zodl). On 1 January 2027 we read all 53,855 completed ones from 29 July to 31 December 2026.

1. Keep swaps into ZEC of at least 0.2 that name a sender. There were 9,736.
2. Count the distinct senders. There were 4,646. Leave out the 428 that got at least 90% back at the same address, which leaves 4,218.
3. Count ten Bitcoin, Litecoin, Dogecoin or Dash addresses as one user. There were 1,271. About 3,070 users remain.

A swap back with Zodl could come from any of them. It could also come from anyone who sent ZEC to Zodl from another wallet.
