zk.money lets users send DAI privately on Aztec and move it into sUSDS savings. Funds are escrowed on Ethereum. Names, deposits and withdrawals are public.

Every withdrawal and refund needs a zk proof and a signature from a live AWS Nitro enclave (TEE). The enclave decrypts and reads the operations it handles. Aztec Labs controls names, the code of future deposit addresses and the contract lists the released wallets use.

### Architecture

The portal releases funds only after Aztec proves the withdrawal message and one registered enclave signer co-signs it. Anyone can submit both to the portal. For a plain DAI withdrawal, the message fixes the recipient and tip amount. The caller chooses who receives the tip.

### Flow

1. **Deposit.** Fund an Ethereum deposit address called a SIPA. Anyone can sweep the funds into the portal. Reusing the address links deposits. USDC converts to DAI through Maker’s PSM and USDT through Curve. Aztec credits private notes after fees.
2. **Pay.** The wallet looks up your contact’s Aztec address in the registry and sends a private transfer.
3. **Withdraw.** You burn private notes on Aztec. A relayer submits the proven withdrawal on Ethereum. A swap escrow can pay USDC, USDT or ETH and provide ETH for gas.

### Keys

Accounts sign with a passkey. The released wallet creates it only in Apple's, Google's or 1Password's synced passkey manager, or on a security key. A deposit address can also carry an operation, signed by the account's current keys, that adds a passkey when the address is swept. Losing the last passkey can lock the user out of their account.

[Desktop 0.1.28](https://github.com/l2beat/l2beat/blob/f14dc1c7fc7debf119d5d5e3cc6f640ee5e9de4a/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#check-a-registered-passkey) asks auth.zk.money for permission to use an existing passkey. Desktop 0.1.33 serves that permission file locally. In a browser test, a registered passkey signed after each reload without a public server.

### App

Desktop lets you replace the Ethereum endpoint, the Aztec nodes and the enclave. Its account service still learns which account you open. PublicNode’s Optimism endpoint receives withdrawal addresses to check whether they belong to ether.fi Cash accounts. Aztec Labs supplies two unsigned lists of contract addresses. Changing them can redirect new deposits and payments.

### Other routes

A separate unsigned list enables withdrawals through Across. Across receives the amount and route for a quote and the [transaction hash](https://github.com/aztec-labs-eng/zkmoney/blob/3fa62ef61175532564790cbecbfd73e97d9bc4e1/packages/wallet-features/src/flows/withdraw/bridgeOutQuote.ts#L277-L290). The wallet reads the payout through the destination chain’s public endpoint. You cannot change that endpoint in settings.

The hosted wallet reloads code on every visit. Its owner can read viewing keys and request harmful passkey signatures through misleading prompts.

### Savings

A second portal holds sUSDS and uses the same enclaves. SkyEscrow converts DAI through USDS into sUSDS shares and deposits them in that portal. Moving out reverses the process. Both amounts appear publicly under one escrow address. Withdrawing the entire position reveals the same share amount again. The wallet only moves savings to and from your own DAI balance.

A third portal holds steakUSDC, shares of Steakhouse's Prime USDC vault on Morpho, moved in from DAI through Maker's PSM in one transaction.

### Names

Tags such as l2beat.zk.money publish Aztec addresses and keys on Ethereum.
- **L1 deposits:** ENS-compatible wallets resolve a tag to a deposit address through the recipient's chosen resolver operator. The default is a centralized resolver who can link deposits to their tag.
- **L2 transfers:** wallets read the registered Aztec address when a tag is added as a contact.

Name claims need the domain owner's signature. XMTP, an encrypted offchain messaging network, powers QR-code or link contacts and carries payment requests.

### Resolver

For ENS lookups, the resolver operator derives each deposit address from a secret shared with the recipient. The assessed wallet derives its own deposit addresses privately. The onchain Resolver checks a zk proof on every lookup, which stops the operator from redirecting payments. Users can choose a custom operator for name payments.

### Migration from v5

Balances of the frozen v5 deployment move here through refunds. The wallet directs refunds of v5 notes and unclaimed deposits to a migration contract. It deposits each refund into the v6 portal for the same account. Users can instead withdraw v5 balances to Ethereum.

### Exits

**Delayed withdrawal.** For a plain DAI payout, Desktop offers manual submission after [an hour waiting for Ethereum settlement](https://github.com/aztec-labs-eng/zkmoney/blob/3fa62ef61175532564790cbecbfd73e97d9bc4e1/packages/front-core/src/core/services/bridge/withdrawalPhases.ts#L43-L103). The portal itself has no one-hour timer. You need ETH for gas and a registered enclave signature.

**Refund.** If Aztec Network governance changes its canonical rollup, anyone can freeze the portals, see [upgrades and governance](#upgrades-and-governance). Refunds then publish note or deposit amounts on Ethereum. An invalid execution or refund proof would also have to get past the enclave checks to release funds.

### Compliance

Desktop checks withdrawal recipients through Predicate via zk.money before burning any notes. A refusal or outage stops the withdrawal at this step. The relayer separately screens token movements against OFAC and optionally Predicate. Submitting a sweep or a proven withdrawal yourself skips only the relayer’s check.

### Fees

A DAI sweep pays {{depositFee}}, or {{registrationSweepFee}} when claiming a name, and an sUSDS sweep {{susdsDepositFee}}. A drawn name is free, and one the user picks costs {{registrationFee}}. Each ordinary withdrawal pays {{withdrawalFee}} toward Aztec fees.

Gas sponsorship requires a registered name or a voucher from a registered account. Desktop stalls if the sponsor runs out of funds or fees exceed its allowance. A different client can pay directly in Aztec’s fee token, Fee Juice. We [tested fee selection](https://github.com/l2beat/l2beat/blob/f14dc1c7fc7debf119d5d5e3cc6f640ee5e9de4a/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#check-independent-fee-options) through simulated payment and withdrawal submission. Bridging Fee Juice from Ethereum publicly links the funding transaction to the Aztec account.

### Limits

DAI deposits share {{depositLimit}} of capacity, refilling over {{depositRefillTime}}. sUSDS deposits share {{susdsDepositLimit}}, refilling over {{susdsDepositRefillTime}}.

DAI deposits, payments and withdrawals are capped at {{transactionAmountCap}} each. sUSDS deposits and withdrawals are capped at {{susdsTransactionAmountCap}} each.

### Anonymity set

Deposit addresses come from three generations of factories. The chart traces depositors through the first generation's addresses and counts each address of the later ones as one depositor. Each migration counts as one depositor, since its v5 refund names no funder. Moves out of savings count no depositor, since the mover already holds funds in zk.money.

### Source verification

The [token verification steps](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-token.md) compare a fresh source build with the DAI and sUSDS L2 contracts pinned by their Ethereum portals. The [verifier steps](/zk-catalog/barretenberg#verifiers) regenerate the keys and Solidity verifiers of the refund and resolver circuits. The [enclave build](https://github.com/aztec-labs-eng/zkmoney-public/blob/f90b3f24ad4dbe936070c6abc38bffea047006ba/README.md#reproduce-the-enclave-image) rebuilds the approved image, whose PCR0 hash the TeeRegistry holds.
