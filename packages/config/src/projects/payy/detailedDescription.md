Payy lets you send USDC to other users or share a payment link. You can withdraw to Ethereum or top up a Payy card. Notes hide owners and amounts, but anyone can trace which notes fund others. Deposits and withdrawals reveal addresses and amounts.

Payy runs the only validator, prover and node. It delivers notes and holds the keys for link and ramp notes. The {{multisigStats}} multisig can upgrade RollupV1 and overwrite its state root immediately. Withdrawals require Payy’s proven updates and the transaction data on its servers.

### Architecture

Each balance is a set of notes. A note holds an amount of USDC and an owner key, and only its commitment enters the state tree. A transaction spends up to two notes, creates up to two and names the commitments it spends, since the circuits use no nullifiers. Payy's node serves every block with its proofs. Ethereum receives only state roots, deposits and withdrawals.

### Flow

1. **Deposit.** The app gives each wallet one fixed deposit address. You send USDC there, and Payy's relayer moves it into the RollupV1 contract with your signed authorization. Deposit address and amount are public.
2. **Send.** Your phone proves the transfer and submits it to Payy's node. The note reaches the recipient through Payy's registry, encrypted to the recipient's key, or as a payment link whose URL holds the note's secret.
3. **Withdraw.** Burn notes for a public Ethereum payout. The next state update pays the recipient or reimburses a whitelisted account that advanced the funds. Card top-ups pay the issuer’s contract. The amount is public.

### Keys

The app is closed source, so how it creates and backs up keys is unverified. Payy's backend keeps wallet backups, and its diagnostics reports have a required field for the recovery phrase. A user needs both note data and keys to spend. Ethereum does not verify that the offchain note data remains available.

### App

The Payy mobile app is closed source. The [repository](https://github.com/polybase/payy) publishes the contracts, circuits, node and backend interfaces. Its open TypeScript client knows only Payy's testnet.

### Compliance

KYC is required for the Payy card and fiat ramps, not for transfers. Payy's backend can block a wallet or an IP address from its services, and its validator can refuse any transaction. The protocol has no view key.

### Fees

The RollupV1 contract charges no fee. Payy pays the gas of deposits and settlement.
