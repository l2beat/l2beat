STRK-20 lets the user shield any ERC-20 token on Starknet, send it privately, use it in DeFi and withdraw it to any address. Senders, amounts and which deposit funds which withdrawal stay hidden inside the pool. Deposits, withdrawals, the first payment to each new contact and DeFi calls are public.

Users trust the holder of the auditor key, which can decrypt every user's history, and the holder of the screener key, which approves deposits. A multisig can upgrade the [pool](https://voyager.online/contract/0x040337b1af3c663e86e333bab5a4b28da8d4652a15a69beee2b677776ffe812a) and the contract that owns every shadow account without delay. Leaving needs StarkWare's sequencer, which alone checks proofs and includes pool transactions.

### Architecture

Each user registers a viewing key, which the pool stores encrypted to the auditor key. Payments travel over channels: the first payment to a contact opens one and names the recipient, later ones only add encrypted notes. A private transfer needs a registered recipient, and registering takes a transaction and fee from the recipient's own account. A note holds an amount of one token, and spending it publishes a nullifier. DeFi actions use open notes, whose amount a helper contract fills after the swap or loan.

### Flow

1. **Register.** The wallet publishes your viewing key, encrypted to the auditor key.
2. **Deposit.** The holder of the screener key signs off on your address, and the pool takes the tokens and creates a note. Address, token and amount are public.
3. **Transfer.** The wallet proves offchain that you may spend your notes and creates notes for the recipient. A paymaster submits the transaction and takes its fee from your notes.
4. **Withdraw.** The pool pays out to any address. Recipient, token and amount are public, and the withdrawing user is encrypted to the auditor key.

### Shadow accounts

A shadow account is a contract the pool deploys for one user, app and index. The pool withdraws tokens to it, runs the app's calls through it and moves the results back into the user's notes. Shadow account addresses derive from the user's viewing key, so whoever holds that key can find them. The [anonymizer](https://voyager.online/contract/0x04f33230dc57855c6e7eabe66dfa0fde82c5458fd0e54827cdb7cb4c474888a7) owns every shadow account and can move what it holds. A helper or target protocol can mishandle funds sent to it.

### Keys

The user's Starknet account signs every action, and their viewing key decrypts their notes. The app derives the viewing key on the device from a signature of the account key. Registration cannot be changed, so a leaked viewing key exposes the user's history for good. Spending a note requires both the account key and the viewing key.

### App

The app is an open-source Chromium extension that Starknet Holdings publishes. Each GitHub release carries the store build as a zip, which Chrome loads unpacked in developer mode. That install holds its own wallet and does not update itself. By default the app talks to Starknet Holdings' gateway, which forwards note discovery to StarkWare's discovery service and relayed transactions to AVNU's paymaster. Starknet Holdings' Starkscan serves activity, NFTs and staking. The settings point the RPC, discovery service, prover and paymaster elsewhere. The gateway stays the fallback RPC, and every shield to the user's own balance asks it for sponsorship. A self-run discovery service and [prover](https://github.com/starkware-libs/sequencer/tree/f2d0c93a057675f6c9eab7292c2fcb13a6dea24d/crates/starknet_transaction_prover) (heavy hardware) keep the viewing key from the gateway for transfers and withdrawals. Deposits need a prover with screening credentials, which receives it.

### Compliance

Every deposit from a Starknet address needs a fresh signature from the pool's screener key. The wallet's prover requests it from a [screening service](https://github.com/starkware-libs/starknet-privacy/tree/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/elliptic-proxy), which checks the address with Elliptic and serves only its credentialed partners. Governance sets a screening policy per helper contract. Five helpers are exempt, among them the CCTP bridge, so USDC bridged in from other chains skips screening. The auditor key is one public key in the pool's storage. Who holds the screener and auditor private keys is not visible onchain, and governance can replace either key at once.

### Fees

Every pool transaction pays a fixed STRK fee, which governance can change at any time, plus gas. Paymasters take their cost from the user's notes.

### Anonymity set

One pool holds every token, but each token forms its own set. Registered users are the upper bound.
