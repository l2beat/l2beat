zk.money on Aztec v5 let you pay privately in DAI and hold savings in sUSDS. Both Ethereum portals froze when Aztec switched to v6. Deposits revert. You can recover existing balances only through refunds.

### Recovering funds

Desktop 0.5.0 cannot request a refund. In the [recovery client](https://github.com/aztec-labs-eng/zkmoney-public/blob/516d90660400aee97166376ba69c5b61ce82a7e4/packages/sdk/src/services/migration/sourceGenerationRuntime.ts#L49-L72), you choose an Ethereum payout or migration to zk.money on Aztec v6. Your passkey authorizes a different payout contract for each route. The client reads its address from a list controlled by Aztec Labs.

For a note refund, the portal checks that you held unspent notes at the freeze. It also requires a registered enclave’s signature. The enclave is an isolated program on AWS Nitro that reads the refund it signs. The refund amount becomes public on Ethereum.

### Choosing a recovery node

To keep note lookups on your computer, [restore the v5 snapshot](https://github.com/l2beat/l2beat/blob/b6a91c9d0d0b95cddec267a749e01f4d02f359fc/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#restore-the-v5-snapshot) from Arweave. In Desktop 0.13.0, set [Old network node URL](https://github.com/aztec-labs-eng/zkmoney-public/blob/516d90660400aee97166376ba69c5b61ce82a7e4/packages/web-wallet/src/ui/endpointsEditor.tsx#L45-L54) under Settings → Endpoints to the local URL printed by the service. Changing it starts a fresh scan. The wallet checks which notes you held at the freeze and whether you had spent them.

### Withdrawing without the relay

[Desktop 0.1.33](https://github.com/l2beat/l2beat/blob/f14dc1c7fc7debf119d5d5e3cc6f640ee5e9de4a/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#check-the-direct-refund-route) lets your Ethereum wallet pay gas and submit a refund directly. Its withdrawal screen still requires a recipient check. The SDK can build the refund separately. We tested the refund flow with a simulated wallet and replayed earlier settlements. We did not refund a holder’s note.

### Who can sign?

You can run the DAI signer on AWS Nitro. The public archive lacks the version approved for sUSDS, so holders depend on the existing signers.

### What remains public?

Names publish Aztec addresses and keys on Ethereum. Reusing a deposit address linked those deposits. Each move into or out of savings also published the DAI and share amounts through the same escrow. The resolver operator could associate payments made through a name with its owner.

### Historical fees and limits

A DAI sweep paid {{depositFee}}, or {{registrationSweepFee}} when claiming a name. Registration cost {{registrationFee}} by default, including its sweep fee.

The DAI portal took {{fpcFundingCut}} from deposits and ordinary withdrawals to sponsor Aztec fees. The sUSDS portal took {{susdsFpcFundingCut}}.

DAI deposits shared {{depositLimit}} of capacity, refilling over {{depositRefillTime}}. sUSDS deposits shared {{susdsDepositLimit}}, refilling over {{susdsDepositRefillTime}}.

DAI deposits, payments and withdrawals were capped at {{transactionAmountCap}} each. sUSDS deposits and withdrawals were capped at {{susdsTransactionAmountCap}} each.

### Source verification
The [token verification steps](https://github.com/l2beat/l2beat/blob/4ea7512d30aced1892a2dc406b3f7b81143e9420/packages/config/src/projects/zkmoney/verificationSteps-token.md) compare a fresh source build with the DAI and sUSDS L2 contracts pinned by their Ethereum portals. The [verifier steps](/zk-catalog/barretenberg#verifiers) regenerate the keys and Solidity verifiers of the refund and resolver circuits.
