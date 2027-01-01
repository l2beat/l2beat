With zkAPI you deposit ETH and pay for AI requests from it for about {{noteTtl}}. No request names the deposit that pays for it.

Open Anonymity runs the app, issues the API keys and signs your balance. The keys work at OpenRouter, which forwards your prompts to the model provider. A single owner key can pause the vault and choose its treasury.

### Architecture

Your app first proves that your balance covers a budget of [$1 to $6, depending on the model](https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/chat/zkapi/services/zkapiModelBudget.mjs#L6-L14).

Your app stores the balance locally. Open Anonymity subtracts each charge from a sealed form of it, a [commitment](https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/docs/note-bound-commitments.md), and signs the result without seeing the balance. The app checks the signature and that the charge stays within the request's budget.

Open Anonymity also runs the indexer, which lists all deposits, and a challenger that disputes exits from outdated balances.

### Flow

1. **Deposit**: You send ETH to the vault contract. It records the amount and an expiry about {{noteTtl}} later.
2. **Request access**: The app proves that an active deposit covers the request's budget. Open Anonymity returns a short-lived OpenRouter key.
3. **Chat**: Send prompts to OpenRouter with that key.
4. **Settle**: Open Anonymity bills the key's usage.
5. **Withdraw**: A normal withdrawal (cooperative close) needs Open Anonymity's clearance. The vault publishes the deposit id and remaining balance. It pays the remainder to your chosen address and the usage to the treasury.

### Keys

The deposit secret and the latest signed balance are the only way to recover unused ETH on your own. Your browser stores them with the key of the address you fund. The app offers no export. Clearing the site data deletes all three.

### App

OA Chat is a hosted browser app with local build instructions. It downloads the list of all deposits and creates the proofs in the browser. By default, it routes prompts and chain reads through `refraction.network`, a relay that sees which hosts you contact. It can [fall back to direct connections](https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/chat/services/networkProxy.js#L7-L10). The hosted build adds private code for sign-in and Fathom analytics to its [public source](https://github.com/OpenAnonymity/oa-chat/tree/d2aefeee1d2a8d89f085c9cde3b4073b82804489). It sends error reports [straight to the monitoring service Sentry](https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/docs/PRIVACY_MODEL.md?plain=1#L5-L16).

### Providers and verifier

OpenRouter and the model provider can [read prompts and responses](https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/zkapi-clientd/docs/PRIVACY.md) and link requests under one key. Open Anonymity's stations, which issue the keys, hold the OpenRouter accounts. Open Anonymity's verifier, in an enclave on Microsoft Azure, checks that each station's account [keeps OpenRouter's own prompt logging and training on prompts off](https://github.com/OpenAnonymity/oa-verifier/blob/a2916c6af618ee46a851af28dee201606de895d8/internal/config/config.go#L90-L102). OpenRouter and model providers [may still store prompts](https://openrouter.ai/blog/announcements/introducing-safety-retention/) to detect abuse. OA Chat's switch [Zero data retention](https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/docs/ZERO_DATA_RETENTION.md), off by default, limits requests to providers that promise to keep none. The verifier's attested image rebuilds from [public source](https://github.com/OpenAnonymity/oa-verifier/tree/a2916c6af618ee46a851af28dee201606de895d8). A station whose settings it cannot read stays approved for up to seven days. OA Chat checks only the verifier's address. Checking its attestation is left to you. If the verifier does not answer, OA Chat still uses the key. OA Chat [refuses a key](https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/chat/services/verifier.js#L998-L1012) that the verifier refuses.

### Recovery

Keep the browser profile with the site data, since the app offers no export. Leave before the deposit expires.

If Open Anonymity refuses to close your deposit, use the escape hatch in the withdrawal form. It works while the vault is unpaused. It needs the [list of deposits](https://github.com/ethereum/zkapi/blob/3342c95871e8422bb878ad40072687c241a68a5b/sdk/services/browserWalletRuntime.js#L848-L853) from Open Anonymity's server and [starts only after](https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/chat/zkapi/services/withdrawalRecovery.mjs#L58-L67) that server has settled your last chat. Anyone can finalize the escape after {{challengePeriod}} unless Open Anonymity challenges it.

Open Anonymity can cancel the escape with a request that was already paid from the balance you claimed. The one-time number (nullifier) they share links the request to your deposit.

Without the server you can [withdraw with our script](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkapi/verificationSteps-recovery.md#withdraw-with-the-script) from the browser data and any Ethereum node. That takes developer tools and the command line.

### Expiry

After the expiry anyone can send the whole deposit to the treasury. Only a pending escape prevents it. On 1 December 2026 the [treasury's own address](https://etherscan.io/address/0x7665Af7d8C08733A22d0ac370EE8c5e2E21379BB) did this to 75 deposits worth 0.7 ETH. An escape still works after the expiry if no one has done it yet.

### Fees

Usage is billed in USD and converted to ETH through a Chainlink feed. The [published server code](https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/crates/zkapi-serverd/src/pricing.rs#L8-L14) adds no fee to the provider's price.
