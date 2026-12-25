You deposit ERC-20 tokens on Base, send them privately to other users, use them in DeFi and withdraw to any address. Payments inside the pool stay hidden from the chain, including which deposit funds which withdrawal. Deposits and withdrawals are public.

The operator, Sunnyside Labs, reads every payment in its enclave and submits every payment and private withdrawal through its relay. An admin multisig can upgrade the pool and the registries of keys and tokens without delay.

### Architecture

Your balance is a set of encrypted notes. The pool stores their hashes in a public tree. Spending a note publishes its nullifier, a mark that blocks a second spend.

The enclave, an isolated server, collects the payments and withdrawals that users sign. It proves them in one batch, an epoch, which the relay submits. Its code is unpublished, which leaves its handling of your data unchecked.

### Flow

1. **Deposit**: You deposit tokens yourself, or anyone sends them to a portal address that you create. A sweep then moves them into the pool. Depositor, token and amount are public.
2. **Transfer**: You sign a payment. The enclave includes it in the next epoch.
3. **Gift**: A gift can pay a wallet that has no account yet. The recipient claims it, or you take it back after a deadline. {{giftRoutes}}
4. **Withdraw**: The pool pays any address and can call an approved DeFi contract. Recipient, token and amount are public.

### Keys

The wallet creates a recovery phrase and account keys on your device. By default it uploads the encrypted phrase to Sunnyside Labs. One wallet signature decrypts it in any browser. No released app can use the phrase without Sunnyside Labs' server.

A spend needs the secrets of the note and a signature from your wallet or a registered key. You can revoke a key. It stays usable for up to {{epochAuthStaleness}} after that.

### App

The hosted wallet at app.privacyboost.io is the only public app. Each visit loads the newest version of its closed core. Other apps can build on the same core through an SDK.

### Exits

The contracts accept a forced withdrawal of up to {{maxForcedInputs}} notes without the relay. Anyone can execute it {{forcedWithdrawalDelay}} after the request. No released tool builds the proof it needs. The circuits and proving keys are public.

### Fees

Every withdrawal pays {{withdrawFee}} to the treasury. The fee for sweeping a portal deposit is {{portalSweepFee}}. Direct deposits are free.
