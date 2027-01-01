You deposit ERC-20 tokens on Base, send them privately to other users, use them in DeFi and withdraw to any address. Outsiders cannot read payments inside the pool.

The operator, Sunnyside Labs, runs the enclave that receives every payment and the relay that submits it. An admin multisig can upgrade the pool and the registries of keys and tokens without delay.

### Architecture

Your balance is a set of encrypted notes. The pool stores their hashes in a public tree. Spending a note publishes its nullifier, a mark that prevents a second spend.

The enclave, an isolated server, collects the payments and withdrawals that users sign. It proves them in one batch, an epoch, which the relay submits.

### Flow

1. **Deposit**: You deposit tokens yourself, or anyone sends them to a portal address that you create. A second transaction (sweep) then moves them into the pool. Depositor, token and amount are public.
2. **Transfer**: You sign a payment. The enclave includes it in the next epoch.
3. **Gift**: A gift can pay a wallet that has no account yet. The recipient claims it, or you take it back after a deadline. {{giftRoutes}}
4. **Withdraw**: The pool pays any address and can call an approved DeFi contract. Recipient, token and amount are public.

### Keys

The wallet creates a recovery phrase and account keys on your device. By default it uploads the encrypted phrase to Sunnyside Labs. One wallet signature decrypts it in any browser. No released app can use the phrase without Sunnyside Labs' server.

A spend needs the secrets of the note and a signature from your wallet or a registered key. You can revoke a key. It stays usable for up to {{epochAuthStaleness}} after that.

### App

The hosted wallet at app.privacyboost.io/personal is the only public app for individuals. Each visit loads the newest version of its closed core. Other apps can build on the same core through an SDK.

### Recovery

Save the recovery phrase, the wallet you sign in with and the [proving key](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-recovery.md). The proof for an exit needs this file. It is part of a 430 MB download that we found only on the server of Sunnyside Labs.

The contracts accept a forced withdrawal of up to {{maxForcedInputs}} notes without the relay. Anyone can execute it {{forcedWithdrawalDelay}} after the request. No released tool builds the proof it needs. We tested it with the account's keys, not with the phrase alone. The circuits are public.

### Fees

Sunnyside Labs [sets the fees](https://docs.privacyboost.io/sdk/concepts/fees) on private payments and withdrawals for each app and wallet. They come on top of the amount. A forced withdrawal instead pays {{withdrawFee}} to the treasury, taken out of the amount. The fee for sweeping a portal deposit is {{portalSweepFee}}. Direct deposits are free.
