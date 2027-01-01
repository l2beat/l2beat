Fluidkey gives you a fresh receiving address for every payment and shows them all as one account. A payer sends to an address or to your name, such as l2beat.fkey.eth. Outsiders see separate payments. Fluidkey sees them all.

Your spending key controls the addresses. Fluidkey creates each address and finds your payments with a second key, the viewing key. It reads the balances and prepares every send that your app signs.

### Flow

1. **Request an address**: The app asks Fluidkey for a new address. A lookup of your name returns a new one each time, signed by Fluidkey's server.
2. **Receive**: Each address belongs to a new Safe, a smart account with a one-time owner that only you can derive. It holds funds before the Safe is deployed. The transfer shows the payer, token and amount.
3. **Send**: Fluidkey picks Safes with enough balance and builds the transfers. You confirm with your PIN. Your app signs them and Fluidkey submits them.

### Keys

Your keys come from a wallet signature and a four-digit PIN. The PIN and the wallet's address are the only inputs of the signed message. Whoever learns the wallet's key can try all 10,000 PINs [in minutes](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/fluidkey/verificationSteps-recovery.md#keys-from-the-sign-in-wallet).

With a Google, Apple, email or Farcaster login on the web, code of the login provider Privy creates the signature. The mobile apps create the keys on the device.

### App

The web app gets addresses and balances from Fluidkey's server. The app's "Verify address ownership" check asks the same server and cannot catch a false address. The analytics service Plausible receives your username when someone opens your payment page, the support chat Intercom when you open Support. Sentry receives app errors. Over Tor the 18 MB of code can take minutes to load. The mobile app gets new code from the update service Expo between store releases.

Noah handles bank transfers. [Sumsub and Noah](https://docs.fluidkey.com/guides/how-to-complete-kyc-on-fluidkey) check your identity document, address and face before you can use the bank feature. [Fluidkey receives your identity details](https://www.fluidkey.com/privacy) after verification.

### Recovery

The open recovery app [SARA](https://github.com/fluidkey/sara) derives your Safes and their owner keys from your sign-in wallet and PIN. It tries the numbers in a range you enter. Deploy each Safe from a separate account without a link to you. Then send the funds in [Eternal Safe](https://github.com/eternalsafe/wallet) with the owner key. Its address needs a little ETH for gas.

Before you share a new address, check that SARA lists it. SARA shows numbers 0 to 99 by default. Raise the range if the address is missing, since Fluidkey can skip numbers. [Your own copy](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/fluidkey/verificationSteps-recovery.md#your-own-copy-of-sara) derives Safes offline. It takes the command line and a browser wallet that holds the phrase of your sign-in wallet. Fluidkey hosts [a ready copy](https://recovery.fluidkey.com).

### Auto-earn

With auto-earn on, Fluidkey's relayers move incoming tokens into yield vaults without asking again. A vault can [lose money or delay withdrawals](https://docs.fluidkey.com/readme/earn).

### Score

Fluidkey computes a score for each account, partly from its balance. The score is a token on Base at a separate address of your account. You claim it or Fluidkey sends it. The token cannot be transferred. Fluidkey says the address [holds no other information](https://www.fluidkey.com/blog/fluidkey-score). It shows that someone uses Fluidkey.

### Fees

On Ethereum you pay the gas shown in the app. On other chains you get [20 free sends a day](https://docs.fluidkey.com/readme/fee-structure). Auto-earn is free, except for 1% a year on USDC on Base in Yield, the [default profile](https://docs.fluidkey.com/readme/earn). Bank transfers have [their own fees](https://docs.fluidkey.com/readme/bank).
