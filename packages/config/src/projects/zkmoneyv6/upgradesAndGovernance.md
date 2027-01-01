No key can change zk.money's portals, enclave registry and payout contracts or the verifier of Aztec's v6 rollup. Aztec's governance can change the rollup's fees, rewards and sequencer queue, slash sequencers and replace the slashing contract by vote.

### Enclave signers and freeze

Anyone can [register a signer](https://oxide.aztec-labs.com/enclave/register) with an AWS Nitro attestation of the approved image. The attestation can be at most {{attestationMaxAge}} old. All portals share the same signers. [One account](https://etherscan.io/address/0x2258b106a394f5459e9a3182d0b409f5dd9b503c) has registered every one so far. If [Aztec governance](https://stake.aztec.network/governance) makes another rollup canonical, anyone can freeze the portals for good. A vote with its delays takes at least 12 days. The portals then pay only refunds and withdrawals proven before the freeze. Desktop 0.1.37 cannot refund v6, which takes a [client of your own](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#refund-v6-notes-after-a-freeze).

### Names and deposit addresses

One Aztec Labs EOA owns the NameRegistry, the ForwardingTable and zk.money in ENS. It can replace the resolver and the registration contract at once. A new contract can reassign names and redirect future payments to them. The EOA can also add deposit routes for new tokens and approve new code for the two previous deposit address factories. Existing deposit addresses keep the code and table they were created with.

Whoever controls the web domain zk.money can reclaim that name in ENS. A second EOA, the key of Aztec Labs' account service, signs each name claim.

### Savings asset

[Sky governance](https://vote.sky.money/) can upgrade sUSDS, changing balances and transfer rules. Its authorized rate controller can change the savings rate.
