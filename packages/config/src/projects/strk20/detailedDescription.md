You shield ERC-20 tokens on Starknet, send them privately to other users, use them in DeFi and withdraw to any address. Senders, amounts and which deposit funds which withdrawal stay hidden. Deposits, withdrawals and DeFi calls are public. The first payment to each new contact names the recipient.

One auditor key opens every user's history. Every deposit from a Starknet address needs a signature from the screener, a service that checks the address. A multisig can upgrade the [pool](https://voyager.online/contract/0x040337b1af3c663e86e333bab5a4b28da8d4652a15a69beee2b677776ffe812a) at once.

### Architecture

Your balance is a set of encrypted notes in one pool for all tokens. Spending a note publishes its nullifier, a mark that blocks a second spend. A zero-knowledge proof shows that you own the note without revealing which one it is.

Payments travel over channels. The first payment to a contact opens one. Later payments only add encrypted notes. A recipient must register first, from their own Starknet account.

### Flow

1. **Register**: Your wallet publishes your viewing key, encrypted to the auditor key.
2. **Deposit**: The screener checks your address for links to crime, sanctions and services that hide the origin of funds. If it refuses, the tokens stay in your account. Otherwise the pool takes them and creates a note. Address, token and amount are public.
3. **Transfer**: The prover proves that you can spend your notes. By default it sits behind the gateway of Starknet Holdings, which publishes the wallet Bramble. A paymaster submits the transaction and takes its fee from your notes.
4. **Withdraw**: The pool pays any address. Recipient, token and amount are public. Your own address is published encrypted to the auditor key.

### Shadow accounts

DeFi apps can act for you through a shadow account, a contract that the pool deploys for one user and one app. The pool sends tokens to it, runs the app's calls and returns the results as notes. Anyone with your viewing key can find your shadow accounts.

The [anonymizer](https://voyager.online/contract/0x04f33230dc57855c6e7eabe66dfa0fde82c5458fd0e54827cdb7cb4c474888a7) contract owns every shadow account. Whoever upgrades it can take what the accounts hold.

### Keys

Your Starknet account signs every action. Your viewing key decrypts your notes. The app derives it on the device from a signature of the account key. A spend needs both keys.

You cannot replace a registered viewing key. A leaked one exposes your past and future payments for good.

### App

Bramble is an open-source browser extension from Starknet Holdings. Each GitHub release includes the Chrome Web Store build as a zip. Chrome updates the store version automatically.

### Network

By default Bramble sends your viewing key to Starknet Holdings' gateway, which passes it to StarkWare's discovery service to find your notes. The gateway submits private transactions through the paymaster of the exchange AVNU. Starknet Holdings' explorer Starkscan supplies activity, NFTs and staking.

The settings accept your own RPC, discovery service, [prover](https://github.com/starkware-libs/sequencer/tree/f2d0c93a057675f6c9eab7292c2fcb13a6dea24d/crates/starknet_transaction_prover) and paymaster. For the prover StarkWare [recommends](https://github.com/starkware-libs/sequencer/blob/f2d0c93a057675f6c9eab7292c2fcb13a6dea24d/crates/starknet_transaction_prover/README.md?plain=1#L452-L462) 48 virtual processors and 96 GB of memory. [On a PC with 24 GB](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/strk20/verificationSteps-prover.md) a proof took about 20 seconds. Bramble gives up after 30. The published image runs only on AMD processors. Bramble still falls back to the gateway's RPC and asks it to sponsor each deposit to your own balance.

### Fees

Every pool transaction pays a fixed STRK fee plus gas. Two multisigs [can change this fee](#upgrades-and-governance) at any time.
