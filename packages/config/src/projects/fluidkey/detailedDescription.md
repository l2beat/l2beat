Fluidkey gives you a new receiving address for each payment and shows all payments in one account. Each lookup of a name such as l2beat.fkey.eth returns a fresh address. Outsiders see separate payments. Fluidkey sees them all.

Fluidkey runs the closed app and submits every send. For web sign-ins with Google, Apple, email or Farcaster, Privy helps create your keys. Only your keys control your Safes. The hosted app holds those keys and can change at each visit.

### Flow

1. **Request an address.** The app, the API or a lookup of your name asks Fluidkey for a new address. For name lookups, Fluidkey's server signs the answer, so a payer has to trust that the address is yours.
2. **Receive.** Each address is a new Safe controlled by a one-time key that only you can derive. It receives funds before it is deployed.
3. **Send.** Fluidkey picks Safes with enough balance and builds the transfers. When you confirm with your PIN, your app signs what Fluidkey built, and Fluidkey submits it. Spending from several Safes at once links them onchain.

### Keys

The user's keys come from a wallet signature and a four-digit PIN. On the web, that wallet is a Privy wallet behind a Google, Apple, email or Farcaster login, unless the user connects their own. Privy's code creates the signature, and Privy holds part of the wallet's key. The mobile apps create keys on the device instead. Fluidkey gets a viewing key that shows all the user's addresses, while only the user's keys can spend. If the server gives a payer an address derived from a different Safe setup, the recipient’s keys may be unable to withdraw the funds.

### App

Fluidkey also offers a closed mobile app, whose code updates from Expo between store releases. The web app reads the chain through Fluidkey's proxy to Alchemy. Over Tor, its 20 MB of code can take minutes to load. Outside services see a Google, Apple, email or Farcaster login (Privy), the username (Plausible, and Intercom for support) and app errors (Sentry). Banking and identity checks use Noah, Bridge, Persona and Sumsub.

### Recovery

Two open tools let you recover funds without Fluidkey. The [stealth account kit](https://github.com/fluidkey/fluidkey-stealth-account-kit) creates addresses. The [recovery app](https://github.com/fluidkey/sara) finds and deploys the user's Safes. Eternal Safe (eternalsafe.eth) then withdraws the funds. The recovery app sends each deployment from the wallet that created the user's keys, which links the two onchain.

### Auto-earn

With auto-earn on, Fluidkey deposits incoming tokens into yield vaults without repeated user approval. Fluidkey's multisig decides which vaults are offered, and the user's Safe switches to a new set only when they choose. The user can turn auto-earn off, while money already deposited keeps the vaults' risks and withdrawal limits.

### Score

Fluidkey computes a score for each account, partly from its balance. When the user claims it in the app, a token on Base that cannot be transferred goes to a separate stealth address of their account. That address holds nothing else, but it shows publicly that someone uses Fluidkey.

### Compliance

For bank transfers, [Fluidkey receives your identity details](https://www.fluidkey.com/privacy) after verification. [Hide Trail](https://docs.fluidkey.com/readme/advanced-privacy/) routes funds through two exchanges that screen transfers and can hold them.

### Fees

On Ethereum you pay gas in ETH or a supported token. Other chains allow 20 free sends daily. Auto-earn is free, except for USDC on Base in the Yield profile, where a Morpho fee wrapper takes 1% APY. Bank transfers pay no volume fee up to 3,000 USD a month, or 20,000 USD from a score of 10,000. Beyond that the volume fee is 0.10% to 0.30%, depending on the average balance. SWIFT and Fedwire transfers cost 25 USD each. A 50,000 USD average balance includes at least one free transfer monthly, per the [docs](https://docs.fluidkey.com/readme/bank).
