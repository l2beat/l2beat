With zkAPI you deposit ETH and pay for AI requests from it for about {{noteTtl}}. No request names the deposit that pays for it. Deposits and withdrawals are public.

### Architecture

Open Anonymity checks a proof before it issues an API key. The proof shows that your balance covers a budget of at least {{requestChargeCap}} ETH.

Your app stores the balance locally. Open Anonymity subtracts each charge from a hidden [balance commitment](https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/docs/note-bound-commitments.md) and signs the result without reading the balance. The app checks the signature and that the charge stays within the request's budget.

Open Anonymity also runs the indexer and a challenger that disputes escapes from outdated balances. A disputed escape also publishes the time and budget of one request.

### Flow

1. **Deposit** ETH from your wallet. The vault records its amount and an expiry about {{noteTtl}} later.
2. **Request access**: The app proves that an active deposit covers the budget tier of your chosen model. Open Anonymity returns a short-lived OpenRouter key.
3. **Chat**: Send prompts to OpenRouter with that key.
4. **Settle**: Open Anonymity bills the key's usage.
5. **Withdraw**: A cooperative close needs Open Anonymity's clearance. The vault publishes the deposit id and remaining balance. It pays the remainder to your chosen address and the usage to the treasury.

### Keys

The deposit secret and the latest signed balance are the only way to recover unused ETH on your own. The app keeps both in your browser, next to the key of the address you fund, and offers no export. Clearing the site data deletes them.

### App

OA Chat is a hosted browser app with local build instructions. It fetches the whole note tree and proves in the browser. By default, it routes prompts and chain reads through refraction.network. It can [fall back to direct connections](https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/chat/services/networkProxy.js#L7-L10). The hosted build serves the [public source](https://github.com/OpenAnonymity/oa-chat/tree/d2aefeee1d2a8d89f085c9cde3b4073b82804489) with a private layer for the sign-in pages, including Google sign-in, and Fathom analytics.

### Providers and verifier

OpenRouter and the model provider can [read prompts and responses](https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/zkapi-clientd/docs/PRIVACY.md) and link requests under one key. Open Anonymity's stations, which issue the keys, hold the OpenRouter accounts. A verifier in an attestable Azure confidential container checks that each station's account disables provider logging. Its attested image rebuilds from [public source](https://github.com/OpenAnonymity/oa-verifier/tree/a2916c6af618ee46a851af28dee201606de895d8). A station whose settings it cannot read stays approved for up to seven days. OA Chat pins only the verifier's address and leaves the attestation check to you. If the verifier does not answer or approve, OA Chat still uses the key and shows "Key not verified".

### Exits

If Open Anonymity refuses to close your deposit, you can request an escape with your latest signed balance. The vault must be unpaused and the deposit active. Anyone can finalize the escape after {{challengePeriod}} unless Open Anonymity challenges it.

A valid challenge shows that you used that balance for a request. It cancels the escape. The escape and the request carry the same one-time number (nullifier), which lets Open Anonymity link the request to your deposit. You need a newer signature to try again. After the expiry anyone can send the full deposit to the treasury, unless an escape is pending.

### Fees

Usage is billed in USD and converted to ETH through a Chainlink feed, with no fee on top of the provider's price. The unused balance returns at withdrawal.
