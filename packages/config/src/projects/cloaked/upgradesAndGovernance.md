Cloaked can change its app, API, name gateway, indexer and relayer without notice.

The OffchainResolver, the contract that resolves Cloaked names, is immutable. Its owner can replace the gateway addresses and the accepted signer at once. The signer can return any payment address for a Cloaked name. [One key](https://etherscan.io/address/0xDFc622F06EfDD0E830d82f30679A3C9302BC7940) is both owner and signer.

The name clkd.eth belongs to [one of Cloaked's relayer keys](https://etherscan.io/address/0x6c5816aFbE2C0cda91742651e3Bb63f80D25A59c), which can move every Cloaked name to another resolver at once. Existing addresses stay under their owners' keys.
