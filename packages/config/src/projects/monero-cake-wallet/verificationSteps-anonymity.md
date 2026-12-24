## Estimate Monero's daily transactions

1. Read 120 blocks, every 180th block down from 3,835,170, with `https://xmrchain.net/api/block/<height>`.
2. Count the transactions of each block without its coinbase.
3. Multiply the mean by the blocks per day over the same span.

On 2026-12-24 the mean was 44.4 transactions a block over 29.8 days, about 32,000 a day. The figure counts transactions, not people.
