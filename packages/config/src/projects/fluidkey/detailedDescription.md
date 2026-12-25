Fluidkey gives you a fresh receiving address for every payment and shows them all as one account. A payer sends to an address or to your name, such as l2beat.fkey.eth. Outsiders see separate payments. Fluidkey sees them all.

Your keys control the addresses. Fluidkey creates them and finds your payments with a second key, the viewing key. It reads the balances and prepares every send that your app signs.

### Flow

1. **Request an address**: The app asks Fluidkey for a new address. A lookup of your name returns a new one each time, signed by Fluidkey's server.
2. **Receive**: Each address belongs to a new Safe with a one-time owner that only you can derive. It holds funds before the Safe is deployed. The transfer shows the payer, token and amount.
3. **Send**: Fluidkey picks Safes with enough balance and builds the transfers. You confirm with your PIN. Your app signs them and Fluidkey submits them.

### Keys

Your keys come from a wallet signature and a four-digit PIN. With a Google, Apple, email or Farcaster login on the web, Privy's code creates that signature. The mobile apps create the keys on the device.

### App

The web app reads the chain through Fluidkey's proxy to Alchemy. Alchemy can group the Safes you open in one session. Its "Verify address ownership" check asks the server that created the address. It cannot catch a false one. Plausible and Intercom receive your username. Sentry receives app errors. Over Tor the 20 MB of code can take minutes to load. The mobile app updates its code from Expo between store releases.

Noah, Bridge, Persona and Sumsub handle banking and identity checks. [Fluidkey receives your identity details](https://www.fluidkey.com/privacy) after verification.

### Recovery

The open recovery app [SARA](https://github.com/fluidkey/sara) derives your Safes and their owner keys from your sign-in wallet and PIN. It tries the address numbers in a range you enter and cannot find a high number you do not know. It deploys a Safe from whichever wallet is connected. Switch to another account first, or the deployment links your sign-in wallet to the Safe. [Eternal Safe](https://github.com/eternalsafe/wallet) then sends the funds with the owner key.

Before you share a new address, check that SARA lists it. Raise the range if you have more than 100 Safes. [Your own copy](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/fluidkey/verificationSteps-recovery.md#your-own-copy-of-sara) runs offline. Fluidkey hosts [the public one](https://recovery.fluidkey.com).

### Auto-earn

With auto-earn on, Fluidkey's relayers move incoming tokens into yield vaults without asking again. Fluidkey's multisig decides which vault sets exist. Your Safe switches to another set only with your signature. Money in a vault keeps the vault's risks and withdrawal limits after you turn auto-earn off.

### Score

Fluidkey computes a score for each account, partly from its balance. The score is a token on Base at a separate stealth address of your account. You claim it or Fluidkey sends it. The token cannot be transferred. The address holds nothing else and shows that someone uses Fluidkey.

### Fees

On Ethereum you pay the gas shown in the app. Other chains include [20 free sends a day](https://docs.fluidkey.com/readme/fee-structure). Auto-earn is free, except for 1% a year on USDC on Base in the Yield profile. Bank transfers have [their own fees](https://docs.fluidkey.com/readme/bank).
