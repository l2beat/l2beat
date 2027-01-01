Fluidkey gives you a fresh receiving address for every payment and shows them all as one account. A payer sends to an address or to your name, such as l2beat.fkey.eth. Outsiders see separate payments. Fluidkey sees them all.

Your spending key controls the addresses. Fluidkey creates each address and finds your payments with a second key, the viewing key.

### Flow

1. **Request an address**: The app asks Fluidkey for a new address. A lookup of your name returns a new one each time.
2. **Receive**: Each address belongs to a new Safe, a smart account with a one-time owner that only you can derive. It holds funds before the Safe is deployed. The transfer shows the payer, token and amount.
3. **Send**: Fluidkey picks Safes with enough balance and builds the transfers. You confirm with your PIN. Your app signs them and Fluidkey submits them.

### Keys

Your keys come from a wallet signature and a four-digit PIN. Whoever learns the wallet's key can try all 10,000 PINs [in minutes](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/fluidkey/verificationSteps-recovery.md#keys-from-the-sign-in-wallet).

### App

The app's "Verify address ownership" check asks Fluidkey's server and cannot catch a false address. Over Tor the 18 MB of code can take minutes to load. The mobile app gets new code from the update service Expo between store releases.

[Sumsub and Noah](https://docs.fluidkey.com/guides/how-to-complete-kyc-on-fluidkey) check your identity document, address and face before you can use the bank feature. [Fluidkey receives your identity details](https://www.fluidkey.com/privacy) after verification.

### Recovery

The open recovery app [SARA](https://github.com/fluidkey/sara) derives your Safes and their owner keys from your sign-in wallet and PIN. It tries the numbers in a range you enter. Deploy each Safe from a separate account without a link to you. Then send the funds in [Eternal Safe](https://github.com/eternalsafe/wallet) with the owner key. Its address needs a little ETH for gas.

Before you share an address for a large payment, check that SARA lists it. SARA shows numbers 0 to 99 by default. Raise the range if the address is missing, since Fluidkey can skip numbers. [Your own copy](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/fluidkey/verificationSteps-recovery.md#your-own-copy-of-sara) derives Safes offline. It takes the command line and a browser wallet that holds the phrase of your sign-in wallet. Fluidkey hosts [a ready copy](https://recovery.fluidkey.com).

### Auto-earn

With auto-earn on, Fluidkey's relayers move incoming tokens into yield vaults without asking again. A vault can [lose money or delay withdrawals](https://docs.fluidkey.com/readme/earn).

### Score

Fluidkey computes a score for each account, partly from its balance. The score is a token on Base at a separate address of your account.

### Fees

On Ethereum you pay the gas shown in the app. On other chains you get [20 free sends a day](https://docs.fluidkey.com/readme/fee-structure).
