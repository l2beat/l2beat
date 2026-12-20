# How many notes could pay for a new request?

At [Ethereum block 26,670,654](https://etherscan.io/block/26670654) on 20 December 2026, the vault had ten active, unexpired notes. The operator sees the request’s budget tier. A note with too little remaining credit cannot cover that tier.

1. Pin all reads to this block, timestamp `1797758423`. On [ZkApiVault](https://etherscan.io/address/0x4386FDbdA35D995beB3BF8625118Ec5982ec81fe#code), read `nextNoteId()` (137). Check that `NoteDeposited` events cover IDs 0 through 136 exactly once.
2. Compare each event’s `expiryTs` with the block timestamp. Use the recorded expiry because the vault rounds it to a time bucket. IDs 0 through 120 had expired. Sixteen notes remained.
3. Read `notes(id)` at the same block for IDs 121 through 136. The fourth field is the status. IDs 124 and 126 through 130 were closed (3). The other ten were active (1).

This counts current vault entries. It cannot establish which notes have enough credit, how many people hold them or which note paid for a past request.
