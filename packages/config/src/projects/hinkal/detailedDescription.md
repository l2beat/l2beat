You hold ETH and ERC-20 tokens in a private balance on Ethereum, send them to other Hinkal users, swap them and withdraw to any address. Who pays whom and which deposit funds which withdrawal stay hidden. Deposits and withdrawals are public. Private payments show their token and a fee that reveals roughly the amount.

Hinkal runs the wallet, the enclave that can read every note and the relayers that submit every payment. Its {{multisigStats}} multisig can replace the proof checks after {{timelockDelay}}.

### Architecture

Your balance is a set of encrypted notes. The pool stores their hashes in one tree for all tokens. Spending a note publishes its nullifier, a mark that blocks a second spend. A zero-knowledge proof shows that you own the note without revealing which one it is.

Each note is encrypted to its recipient and to a fixed key of Hinkal's enclave, a server in Google Cloud whose code the wallet does not check. The pool's code is fixed. It trusts a verifier that the multisig can replace after {{timelockDelay}}. A second contract, the HinkalHelper, prepares the inputs for each proof check and lists the relayers.

### Flow

1. **Shield**: A public account of your wallet deposits into the pool. Its address, token and amount are public.
2. **Send**: A private send creates a note for another private address. Hinkal's relayer submits it. Token and fee are public. The fee reveals roughly the amount.
3. **Receive**: You share a private address or a payment link. A payer without a private balance deposits to it in public.
4. **Unshield**: The pool pays any address. Recipient, token and amount are public.

### Keys

Your recovery phrase derives your public accounts and one private account. The private account has two keys. The nullifying key finds and decrypts your notes. The spending key signs each spend on your device. If you sign up with Google, Hinkal's server keeps your encrypted recovery phrase.

### App

[Hinkal Wallet](https://chromewebstore.google.com/detail/khfjgapjfcdoffmklchibpepboholpbe) is a closed-source Chrome extension. Seconds after you create a wallet, it sends the nullifying key to the enclave, which finds your notes and builds your proofs. With Remote Proving off in Settings, the wallet downloads the pool's notes and proves on your device. This hides nothing from Hinkal, whose enclave still opens every note. An IP-hiding route does not help either, because the wallet's requests name your accounts.

The wallet reads the chain through fixed public RPC nodes. Hinkal's servers store the list of your public accounts.

### Swaps and public accounts

A swap hands shielded funds to a contract registered on the pool, which returns the result as new notes. Tokens and amounts are public. A faulty contract can lose only what that transaction sent it. Swaps use LI.FI. Bridges use NEAR Intents. Its quote names a deposit address that the wallet does not check.

Your public accounts connect to dapps. They delegate control to the HinkalWallet contract, which takes orders from an upgradeable contract, the Emporium. An Emporium upgrade can move everything these accounts hold.

### Fees

The contracts take no fee. The wallet charges 0.25% on shields, private sends and unshields and 0.35% on swaps and bridges, plus gas. All of it goes to Hinkal's relayer.
