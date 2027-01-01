# Active deposits

At [Ethereum block 26,751,900](https://etherscan.io/block/26751900) on 31 December 2026, the vault had eight active, unexpired notes. The operator sees the request’s budget tier. A note with too little remaining credit cannot cover that tier.

1. Pin all reads to this block, timestamp `1798739903`. On [ZkApiVault](https://etherscan.io/address/0x4386FDbdA35D995beB3BF8625118Ec5982ec81fe#code), read `nextNoteId()` (142). Check that `NoteDeposited` events cover IDs 0 through 141 exactly once.
2. Compare each event’s `expiryTs` with the block timestamp. Use the recorded expiry because the vault rounds it to a time bucket. IDs 0 through 125 had expired. Sixteen notes remained.
3. Read `notes(id)` at the same block for IDs 126 through 141. The fourth field is the status. IDs 126 through 130, 132, 133 and 138 were closed (3). The other eight were active (1).

This counts current vault entries. It cannot establish which notes have enough credit, how many people hold them or which note paid for a past request.
