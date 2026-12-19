zk.money on Aztec v5 let you pay privately in DAI and hold savings in sUSDS. Both Ethereum portals froze when Aztec switched to v6. Deposits revert. You can recover existing balances only through refunds.

### Recovering funds

Desktop 0.5.0 cannot request a refund. In the [recovery client](https://github.com/aztec-labs-eng/zkmoney-public/blob/516d90660400aee97166376ba69c5b61ce82a7e4/packages/sdk/src/services/migration/sourceGenerationRuntime.ts#L49-L72), you choose an Ethereum payout or migration to zk.money on Aztec v6. Your passkey authorizes a different payout contract for each route. The client reads its address from a list controlled by Aztec Labs.

The client needs a copy of the Aztec state at the freeze to prove which notes you owned and had not spent. A refund publishes the amount on Ethereum. The portal checks a proof against the frozen state and requires a registered enclave signature. An enclave is an isolated program running on AWS Nitro. It reads the refund it signs.

### Who can sign?

For DAI, the [enclave guide](https://docs.zk.money/docs/run-an-enclave) explains how to register another instance of the approved image. Aztec Labs has not published the approved sUSDS image. Holders of sUSDS depend on the existing signers.

### What remains public?

Names publish Aztec addresses and keys on Ethereum. Reusing a deposit address linked those deposits. Each move into or out of savings also published the DAI and share amounts through the same escrow. The resolver operator could associate payments made through a name with its owner.

### Historical fees and limits

A DAI sweep paid {{depositFee}}, or {{registrationSweepFee}} when claiming a name. Registration cost {{registrationFee}} by default, including its sweep fee.

The DAI portal took {{fpcFundingCut}} from deposits and ordinary withdrawals to sponsor Aztec fees. The sUSDS portal took {{susdsFpcFundingCut}}.

DAI deposits shared {{depositLimit}} of capacity, refilling over {{depositRefillTime}}. sUSDS deposits shared {{susdsDepositLimit}}, refilling over {{susdsDepositRefillTime}}.

DAI deposits, payments and withdrawals were capped at {{transactionAmountCap}} each. sUSDS deposits and withdrawals were capped at {{susdsTransactionAmountCap}} each.

### Source verification
The [token verification steps](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-token.md) compare a fresh source build with the DAI and sUSDS L2 contracts pinned by their Ethereum portals. The [verifier steps](/zk-catalog/barretenberg#verifiers) regenerate the keys and Solidity verifiers of the refund and resolver circuits.
