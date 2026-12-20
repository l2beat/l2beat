With zkAPI you deposit ETH and pay for AI requests without sending the deposit ID with each request. Deposits and withdrawals are public. Open Anonymity sees the time and budget tier of each request. The model provider can read your prompts.

### Architecture

Open Anonymity verifies request proofs before issuing API keys. Its signing keys are fixed in the vault. A new key requires proof that the user's balance covers a budget of at least {{requestChargeCap}} ETH.

Your app stores the balance locally. The operator receives a cryptographic commitment to the deposit.

The operator can subtract a charge from the [balance commitment](https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/docs/note-bound-commitments.md) and sign the result without reading the balance. The app checks the charge and signature and stores the new balance.

The operator also runs the indexer and a challenger that disputes escapes from outdated balances.

### Flow

1. **Deposit** ETH from your wallet. The vault records its amount and an expiry about {{noteTtl}} later.
2. **Request access.** The app proves an active note covers the budget tier of your chosen model. The operator returns a short-lived OpenRouter key.
3. **Chat.** Send prompts to OpenRouter with that key.
4. **Settle.** The operator bills the key's usage.
5. **Withdraw.** A cooperative close needs the operator's clearance. The vault publishes the note id and remaining balance. It returns the remainder to your chosen address and pays usage to the treasury.

### Keys

Keep the note secret and latest signed balance saved by the app. You need both to recover unused ETH on your own.

### App

OA Chat is a hosted browser app with local build instructions. It fetches the whole note tree and proves in the browser. By default, it routes prompts and chain reads through refraction.network. It can [fall back to direct connections](https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/chat/services/networkProxy.js#L7-L10). The hosted build serves the [public source](https://github.com/OpenAnonymity/oa-chat/tree/d2aefeee1d2a8d89f085c9cde3b4073b82804489) with a private layer for the sign-in pages, including Google sign-in, and Fathom analytics.

### Providers and verifier

OpenRouter and the model provider can [read prompts and responses](https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/zkapi-clientd/docs/PRIVACY.md) and link requests under one key. Open Anonymity's stations hold the OpenRouter accounts. A verifier in an attestable Azure confidential container checks that each station's account disables provider logging. Its attested image rebuilds from [public source](https://github.com/OpenAnonymity/oa-verifier/tree/a2916c6af618ee46a851af28dee201606de895d8). A station whose settings it cannot read stays approved for up to seven days after its last pass. OA Chat pins only the verifier's address, so the user must check the attestation personally. When the verifier is unreachable, OA Chat still accepts a station-signed key and shows "Key not verified".

### Exits

If Open Anonymity refuses to close your note, you can request an escape while the vault is unpaused and the note is active. Submit your latest signed balance. A later pause cannot stop a pending escape. Anyone can finalize it after {{challengePeriod}} unless the operator challenges it.

A valid challenge proves you used that balance for a request. It links the request to your deposit and returns the note to active status. You need an updated signature to try again. If the note expires while active, anyone can send its balance to the treasury.

### Compliance

The vault has no onchain screening. The operator can refuse keys or clearance.

### Fees

Usage is billed in USD and converted to ETH through a Chainlink feed, with no fee on top of the provider's price. The unused balance returns at withdrawal.
