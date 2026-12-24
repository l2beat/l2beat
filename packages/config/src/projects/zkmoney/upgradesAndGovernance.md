No key can change Aztec v5's rollup or zk.money's portals and payout contracts. Both portals are frozen, and no party can undo it.

### Enclave signers

Anyone can register a signer with an AWS Nitro attestation of the approved image up to {{attestationMaxAge}} old. DAI has {{teeSignerCount}} registered signers, and sUSDS has {{susdsTeeSignerCount}}. The portals' ownership is renounced, which fixes the approved images.

### Names and services

Two Aztec Labs EOAs control *.zk.money names. The deployer owns the NameRegistry and can replace its registration, metadata and resolver contracts at once. It can reassign names and redirect future payments to them. It also owns zk.money in ENS, which the DNS holder can reclaim. The domain owner can refuse claims and sign custom fees.

Aztec Labs also controls the hosted wallet, the Desktop releases and the two unsigned contract lists that both wallets use.

### Savings asset

[Sky governance](https://vote.sky.money/) can upgrade sUSDS, changing balances and transfer rules. Its authorized rate controller can change the savings rate.
