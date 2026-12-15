Cloaked is a wallet that gives the user a fresh receiving address for every payment and shows them all as one account. Payers use the user's name, like ltwobeat.clkd.eth, and each lookup returns a new address. Outsiders see separate payments, while Cloaked sees all of them.

The user trusts Cloaked, which holds a key that sees all their addresses, runs the closed-source app and submits every send. Only the user's keys control their addresses, and the hosted vault that holds those keys can change at any visit. An open recovery tool exports the keys without Cloaked.

### Keys

The app creates the user's keys in their browser, from a passkey, a wallet signature and a four-digit PIN, or an email login through Web3Auth. The passkey must support the PRF extension, as Apple Passwords, Google Password Manager, 1Password and security keys with hmac-secret do. Cloaked gets a viewing key that shows all the user's addresses, while only the user can spend. Recovery requires the passkey or its encrypted backup, or the original wallet and PIN. If the service and the app derive different addresses, the recipient may never be able to spend the payment.

### Flow

1. **Request an address.** The app, the API or a lookup of your name asks Cloaked for a new address. For name lookups, Cloaked's server signs the answer, so a payer has to trust that the address is yours.
2. **Receive.** Each address is a plain account that only your spending key can control.
3. **Send.** Cloaked picks addresses with enough balance and prepares the transaction, your app signs it, and Cloaked submits it. Change goes to a fresh address in the same transaction, and a send that uses several addresses shows onchain that they belong together.

### App

The app reads balances through Cloaked's servers. Alchemy, under Cloaked's key, gets the app's reads of a linked ENS name, the tokens and contracts it reviews, and addresses it recovers from Privacy Pools. Reown, WalletConnect's maker, gets the IP and Cloaked's project id whenever a sign-in or approval opens. The payment page a shared link opens loads its font from Google, which learns the payee's Cloaked name and the payer's IP. The email login runs on Web3Auth's page, which loads hCaptcha, Google Analytics and Segment. The open [recovery tool](https://github.com/cloakedxyz/clkd-recovery) recreates the user's address keys offline.

### Incognito

The Incognito balance moves funds through [Privacy Pools](/privacy/projects/privacy-pools). Cloaked submits both the deposit and the withdrawal, so it knows which belong together, and it keeps that record.

### Compliance

Cloaked uses the user's IP address for sanctions and geographic checks and can refuse quotes or relays, for example for tokenized stocks.

### Fees

Gas for each send comes out of the sent token, so no native balance is needed. Incognito withdrawals pay Cloaked's relay 0.1% for USDC, per its relayer API.
