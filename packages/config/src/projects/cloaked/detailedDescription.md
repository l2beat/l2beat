Cloaked gives you a fresh receiving address for every payment and shows them all as one account. A payer sends to an address or to your name, such as ltwobeat.clkd.eth. Outsiders see separate payments. Cloaked sees them all.

Your spending key controls the addresses. Cloaked creates each address and finds your payments with a second key, the viewing key. It reads the balances and prepares every send that your app signs.

### Flow

1. **Request an address**: The app asks Cloaked for a new address. A lookup of your name returns a new one each time, signed by Cloaked's server.
2. **Receive**: Each address is a plain account. The transfer shows the payer, token and amount.
3. **Send**: Cloaked picks funded addresses and prepares the transaction. Your app signs it and Cloaked submits it. The rest of the balance moves to a fresh address. The payee can follow it.

Spending from several addresses together links them onchain.

### Keys

The app creates your keys in the browser. You sign up with a passkey, an email through MetaMask Embedded Wallets or a wallet signature with a four-digit PIN. Cloaked [stores the login email](https://www.clkd.xyz/docs/privacy) with your account. Passkeys work with Apple Passwords, Google Password Manager, 1Password and security keys with hmac-secret.

An attacker who breaks elliptic curves starts from a public key. For an email account, MetaMask Embedded Wallets [returns it](https://app.unpkg.com/@toruslabs/torus.js@19.0.0/files/dist/lib.esm/index.js#L525-L537) to anyone who knows the address. A wallet publishes its key with its first transaction. The attacker then has only 10,000 PINs to try. A passkey account publishes no key that leads to its other addresses.

### App

The vault is the part of the app that holds your keys and signs. It loads from Cloaked at each visit, also inside the browser extension. It sends some reads straight to the RPC provider Alchemy, which learns your linked ENS name, tokens and contracts. WalletConnect's maker Reown sees your IP whenever a sign-in or approval opens. A payment link loads its font from Google, which learns your Cloaked name and the payer's IP. The email login page loads hCaptcha, Google Analytics and Segment.

### Recovery

The open [recovery tool](https://github.com/cloakedxyz/clkd-recovery) derives your addresses and their private keys from your backup file and password, or from your wallet and PIN. It works offline. An address with ETH pays its own gas. Tokens need ETH added.

Cloaked hosts [a ready copy](https://recovery.clkd.xyz). Without it you [build the tool yourself](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/cloaked/verificationSteps-recovery.md#your-own-copy-of-the-tool) on the command line.

### Incognito

The Incognito balance holds ETH, USDC or USDT in [Privacy Pools v1](/privacy/projects/privacy-pools) on Ethereum. Since 31 December 2026 neither the pools nor the app take deposits. To withdraw, open Send and select your private balance. Cloaked submits the withdrawal and [can link it](https://clkd.xyz/docs/privacy-pools) to your deposit. Without Cloaked, the recovery tool gives you a phrase to load on [v1.privacypools.com](https://v1.privacypools.com/account/load).

### Fees

Gas comes out of the token you send. Swaps and bridges cost 0.70%.
