Cloaked gives you a fresh receiving address for every payment and shows them all as one account. A payer sends to an address or to your name, such as ltwobeat.clkd.eth. Outsiders see separate payments. Cloaked sees all of them.

Your keys control the addresses. Cloaked holds a second key, the viewing key, that only finds them. It creates the addresses, reads their balances and submits every send.

### Flow

1. **Request an address.** The app asks Cloaked for a new address. A lookup of your name returns a new one each time, signed by Cloaked's server.
2. **Receive.** Each address is a plain account. The transfer shows the payer, token and amount.
3. **Send.** Cloaked picks funded addresses and prepares the transaction. Your app signs it and Cloaked submits it. Change goes to a fresh address, which the payee can trace.

Spending from several addresses together links them onchain.

### Keys

The app creates your keys in the browser from a passkey, from a wallet signature with a four-digit PIN, or from an email login through MetaMask Embedded Wallets. The passkey provider must support the PRF extension. Apple Passwords, Google Password Manager, 1Password and security keys with hmac-secret do.

The email provider returns the root public key of an account to anyone who knows the email address. Breaking elliptic curves would then open that account.

### App

The signing vault loads from Cloaked at each visit, also inside the browser extension. Alchemy answers some reads under Cloaked's key and learns your linked ENS name, tokens and contracts. WalletConnect's maker Reown sees your IP whenever a sign-in or approval opens. A payment link loads its font from Google, which learns your Cloaked name and the payer's IP. The email login page loads hCaptcha, Google Analytics and Segment.

### Recovery

The open [recovery tool](https://github.com/cloakedxyz/clkd-recovery) derives every address and its private key from your backup file and password, or from your wallet and PIN. It works offline. Each address needs ETH for gas to spend.

### Incognito

The Incognito balance moves funds through [Privacy Pools](/privacy/projects/privacy-pools). Cloaked submits both the deposit and the withdrawal and [can link the two](https://clkd.xyz/docs/faq).

### Fees

Gas comes out of the token you send. Swaps and bridges cost 0.70%. Incognito deposits pay the pool's fee and [a Cloaked fee](https://clkd.xyz/docs/terms).
