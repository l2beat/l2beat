No key can change Aztec's v6 rollup or zk.money's portals, enclave registry and payout contracts.

### Enclave signers and freeze

Anyone can register a signer with an AWS Nitro attestation of the approved image up to {{attestationMaxAge}} old. All portals share the same signers. If [Aztec governance](https://stake.aztec.network/governance) makes another rollup canonical, anyone can freeze the portals for good. A vote with its delays takes at least 12 days. Only refunds then release funds.

### Names and deposit addresses

One Aztec Labs EOA owns the NameRegistry, the ForwardingTable and zk.money in ENS. It can replace the resolver and the registration contract at once, which can reassign names and redirect future payments to them. It can also add deposit routes for new tokens and approve new code for the previous deposit address factory. Existing deposit addresses keep the code and table they were created with.

The DNS holder can reclaim zk.money in ENS. A second EOA, the key of Aztec Labs' account service, signs each name claim.

### Savings asset

[Sky governance](https://vote.sky.money/) can upgrade sUSDS and change its savings rate.
