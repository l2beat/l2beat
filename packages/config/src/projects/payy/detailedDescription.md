Payy let you send USDC to other users, share a payment link or top up a Payy card. Settlement has been halted since 24 September 2026. You cannot withdraw a balance today. [Refund claims](https://x.com/payy_link/status/2124267989553803611) closed on 21 November 2026. The escrow holds 711 USDC.

Owners and most amounts stay hidden. Anyone can follow which notes funded which, from each deposit to each withdrawal. Deposits and withdrawals show address and amount.

Payy ran the only validator, prover and node. It holds the keys of link and card top-up notes. The {{multisigStats}} multisig can upgrade the escrow at once.

### Architecture

Each balance is a set of notes. A note holds an amount of USDC and an owner key. Only its hash enters the state tree. A payment spends up to two notes, creates up to two and publishes the hashes of all of them. Payy's node served every block with its proofs. Ethereum receives only state roots, deposits and withdrawals.

### Flow

1. **Deposit**: The app gave each wallet one fixed deposit address. You sent USDC there. Payy's relayer moved it into the RollupV1 contract with your signed authorization. Address and amount were public.
2. **Send**: Your phone proved the payment and submitted it to Payy's node. The note reached the recipient through Payy's registry, encrypted to the recipient's key, or as a payment link whose URL held the note's secret.
3. **Withdraw**: You burned notes for a public Ethereum payout. The next state update paid the recipient or reimbursed a whitelisted account that had advanced the funds. Card top-ups paid the issuer's contract. The amount was public.

### Keys

We could not check how the closed app creates and backs up keys. Payy's backend keeps wallet backups. A diagnostics report, which you send yourself, has a [required field for the recovery phrase](https://github.com/polybase/payy/blob/2f95947f12981a838f6f0c9dddace825bf835502/pkg/data/src/diagnostics.rs#L17-L27). Whoever reads that phrase can spend your balance. Refund claims [required this report](https://x.com/payy_link/status/2124267989553803611). If you filed one, do not use the phrase again.

Spending takes both the note data and the key. Ethereum stores no note data. If your phone and Payy both lose it, the balance is lost.

### App

The Payy mobile app is closed source. The [repository](https://github.com/polybase/payy) publishes the contracts, circuits, node and backend interfaces. Its open TypeScript client knows only Payy's testnet.

### Fees

The RollupV1 contract charges no fee. Payy paid the gas of deposits and settlement.
