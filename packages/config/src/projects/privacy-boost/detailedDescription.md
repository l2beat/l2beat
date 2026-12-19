Privacy Boost lets apps on Base give their users a private ERC-20 balance. The user deposits tokens, sends them privately to other users, uses them in DeFi through approved gateways and withdraws to any address. Everything inside stays hidden from the chain, while the operator's enclave sees every transfer in plaintext.

Users trust the operator, Sunnyside Labs, whose TEE processes and whose relay submits every transaction. They also trust the admin multisig, which can upgrade every contract instantly. If the operator stops, a forced withdrawal takes funds out after {{forcedWithdrawalDelay}}, in public.

### Architecture

Deposits become notes whose Poseidon2 commitments enter an onchain Merkle tree, and spending a note publishes its nullifier. The TEE collects the transfers and withdrawals users approve and batches them into epochs. A permissioned relay submits each epoch with a Groth16 validity proof. The TEE's code is unpublished, so what it does with the plaintext cannot be checked. Its isolation rests on the hardware vendor and on resistance to attacks by anyone with physical access.

### Flow

1. **Deposit.** You deposit tokens directly, or anyone sends them to a portal address (EIP-7702) you generate locally. A sweep then moves them into the pool for you. Depositor, token and amount are public.
2. **Transfer.** You approve a spend, and the TEE includes it in the next epoch.
3. **Gift.** A gift note goes to its recipient, or back to the sender after a deadline. {{giftRoutes}}
4. **Withdraw.** The pool pays out to any address and can call an approved gateway for DeFi. Recipient, token and amount are public.

### Keys

The closed SDK can derive account keys from a wallet signature, linking the wallet to the account. By default the hosted wallet uploads encrypted private keys to the operator. The wallet derives the recovery key from one signature, so you can restore the backup in any browser.

AuthRegistry records registered keys and spend approvals in a Merkle tree. Epoch proofs accept roots up to {{epochAuthStaleness}} old. A revoked key or approval can remain usable that long. Spending requires the note secrets and either the owner’s wallet or a valid authorization key.

### App

Apps integrate the Privacy Boost SDK, whose core is closed source. The operator's hosted wallet is the only public app. It runs that core as WebAssembly and reads the chain through Alchemy under the operator's key. Each visit loads the newest core the operator has deployed, since the app pins no core version.

### Exits

**Forced withdrawal.** If the operator turns malicious or stops processing withdrawals, a user can prove a forced withdrawal of up to {{maxForcedInputs}} notes locally. The contract checks the authorization at request time, and anyone can execute the withdrawal {{forcedWithdrawalDelay}} later if the notes are still unspent. The account owner can cancel it. It publishes the spent notes and exposes the linked account.

### Compliance

Auditors appointed by the admin multisig can query the TEE's Audit API for the balance and history of any address, without the user's consent. The AuditGateway lists {{auditorCount}} auditors. The TEE is meant to record each access on that contract, but with its code unpublished this is unverifiable.

### Fees

Standard deposits pay no protocol fee. Portal deposits pay a sweeper fee of {{portalSweepFee}}, capped at 10%, and have token-specific minimum sweep amounts. Withdrawals, forced withdrawals and public gift exits pay {{withdrawFee}} to the treasury. A forced withdrawal fixes its fee at request time.
