No one can change the Umbra and StealthKeyRegistry contracts.

[One key](https://etherscan.io/address/0x5777Aa6F437399Af6cef2Fce0BE8D4B4eD7C7232) owns the Umbra contract. It sets the ETH toll on every payment and the addresses that collect it, at once and without a cap. A payment signed for the old toll fails after a change.

A second key owns UmbraBatchSend, which bundles payments. It can only approve tokens for the Umbra contract.

ScopeLift can change the hosted app, its indexer and its relayer without notice.
