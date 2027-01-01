You hold ETH and ERC-20 tokens in a private balance on Ethereum, send them to other Hinkal users, swap them and withdraw to any address. The chain does not show who pays whom or which deposit funds which withdrawal.

Hinkal runs the wallet, the relayers that submit every payment and an enclave with a key to every note. Its {{multisigStats}} multisig can replace the proof checks after {{timelockDelay}}.

### Architecture

Your balance is a set of encrypted notes. The pool stores their hashes in one tree for all tokens. Spending a note publishes its nullifier, a mark that prevents a second spend. A zero-knowledge proof shows that you own the note without revealing which one.

Each note is encrypted to its recipient and to a fixed key of Hinkal's enclave. The enclave is a server in Google Cloud. The pool leaves two tasks to other contracts. Verifiers check each proof. The HinkalHelper decides what they check and which relayers can submit.

### Flow

1. **Shield**: A public account of your wallet deposits into the pool. Its address, token and amount are public.
2. **Send**: A private send creates a note for another private address. Hinkal's relayer submits it. Token and fee are public.
3. **Receive**: You share a private address or a payment link. A payer without a private balance deposits to it in public.
4. **Withdraw**: The pool pays any address. Recipient, token and amount are public.

### Keys

Your recovery phrase derives your public accounts and one private account. The private account has two keys. The nullifying key finds and decrypts your notes. The spending key signs each spend on your device.

### App

[Hinkal Wallet](https://chromewebstore.google.com/detail/khfjgapjfcdoffmklchibpepboholpbe) is a closed-source Chrome extension. Seconds after you create a wallet, it sends the nullifying key to the enclave, which finds your notes and builds your proofs. With Remote Proving off in Settings, the wallet downloads the pool's notes and proves on your device. This hides nothing from Hinkal. An IP-hiding route does not help either, because the wallet sends Hinkal the list of your public accounts. The wallet reads the chain through fixed public RPC nodes.

### Swaps and public accounts

A swap hands shielded funds to a contract registered on the pool, which returns the result as new notes. Tokens and amounts are public. A faulty contract can lose only what that transaction sent it. Swaps and [bridges](https://hinkal-team.gitbook.io/hinkal/hinkal-wallet/cross-chain-swaps-and-sends) from Ethereum use the exchange aggregator LI.FI.

Your public accounts connect to dapps. They delegate control to the HinkalWallet contract. It takes orders from the Emporium, a contract that Hinkal's multisig can upgrade. An Emporium upgrade can move everything these accounts hold.

### Recovery

If Hinkal's servers stop, you need your recovery phrase, two [files saved beforehand](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/hinkal/verificationSteps-recovery.md#files-to-save), an RPC endpoint and [our script](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/hinkal/verificationSteps-recovery.md#withdraw). We [withdrew this way](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/hinkal/verificationSteps-recovery.md#result) on a fork of Ethereum. We found no second copy of the larger file, the proving key, and no one can rebuild it. The address that submits the withdrawal pays the gas and is public next to the recipient.

### Fees

The contracts take no fee. The wallet charges 0.25% on shields, private sends and withdrawals and 0.35% on swaps and bridges, plus gas. All of it goes to Hinkal's relayer.
