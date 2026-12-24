Payy lets you send USDC to other users or share a payment link. You can withdraw to Ethereum or top up a Payy card. Owners and most amounts stay hidden. Anyone can follow which notes fund which, from each deposit to each withdrawal. Deposits and withdrawals show address and amount.

Settlement has been halted since 24 September 2026. Payy runs the only validator, prover and node. It delivers notes and holds the keys of link and card top-up notes. The {{multisigStats}} multisig can upgrade the escrow at once.

### Architecture

Each balance is a set of notes. A note holds an amount of USDC and an owner key. Only its hash enters the state tree. A payment spends up to two notes, creates up to two and names the hashes it spends, because the circuits use no nullifiers. Payy's node served every block with its proofs. Ethereum receives only state roots, deposits and withdrawals.

### Flow

1. **Deposit.** The app gives each wallet one fixed deposit address. You send USDC there. Payy's relayer moves it into the RollupV1 contract with your signed authorization. Address and amount are public.
2. **Send.** Your phone proves the payment and submits it to Payy's node. The note reaches the recipient through Payy's registry, encrypted to the recipient's key, or as a payment link whose URL holds the note's secret.
3. **Withdraw.** You burn notes for a public Ethereum payout. The next state update pays the recipient or reimburses a whitelisted account that advanced the funds. Card top-ups pay the issuer's contract. The amount is public.

### Keys

We could not check how the closed app creates and backs up keys. Payy's backend keeps wallet backups. Its diagnostics reports have a required field for the recovery phrase. Spending takes both the note data and the key. Ethereum does not check that the note data stays available.

### App

The Payy mobile app is closed source. The [repository](https://github.com/polybase/payy) publishes the contracts, circuits, node and backend interfaces. Its open TypeScript client knows only Payy's testnet.

### Fees

The RollupV1 contract charges no fee. Payy paid the gas of deposits and settlement.
