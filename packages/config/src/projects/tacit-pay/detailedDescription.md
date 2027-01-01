You shield ETH into a private balance, pay any Tacit address and withdraw any part to any address. Who pays whom and how much stays hidden inside the pool. A withdrawal does not show which deposit paid for it.

The contracts have no owner, pause or upgrade. Tacit's relay submits your transactions by default. You can also send them from a wallet. The Z DAO, a token vote, controls the app's name and default relay and can add other servers.

### Architecture

A note is a private record of ETH. Onchain it is a hash of its value, its owner's key and a random value. The TacitEvmPool holds all deposits, a tree of note hashes and the spent nullifiers. A nullifier marks a note as spent without naming it. One proof spends up to two notes and creates up to two. Each new note carries a memo with its value, which only the recipient's view key opens. Your app finds your notes by trying to decrypt every memo on your device.

### Deposit addresses

A deposit address is an ordinary address derived from your keys. Anyone can pay it. Anyone can sweep its balance into the pool as a note for you. You can create a new one for each payer. A payment link holds your Tacit address and by default a deposit address, signed with your view key. These addresses release only ETH. Other tokens sent there are stuck.

### Flow

1. **Sign in**: Your wallet signs a fixed message. The page derives your Tacit keys from the signature. Nothing goes onchain.
2. **Shield**: You deposit from your wallet into your own account or straight into another one. You can also pay one of your deposit addresses from any wallet and let the relay sweep it. Your address and the amount are public.
3. **Send**: The page makes the proof on your device and the relay submits it. Nullifiers, note hashes and encrypted memos become public.
4. **Withdraw**: The relay submits your proof. The pool pays the address you chose and takes the relay's fee from your balance. Recipient and amount are public. The change stays a note.

### Keys

Anyone with your sign-in signature controls the funds. Contract wallets cannot sign in.

You can paste a random 64-character key instead, which no wallet signature reveals. If you lose the key, the funds are lost.

A .wei, .gwei or .eth name can publish your Tacit address in its `finance.tacit` text record. Payers can then pay the name.

### App

anon.wei is one HTML page stored as contract code on Ethereum. No one can change a published version. The reviewed one is the TacitPay8244 contract below. anon.wei.limo is a gateway that serves whichever version the Z DAO names. [Check the page by its hash](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-pay/verificationSteps-app.md) and open your saved copy. To make proofs, the page downloads files from tacit.finance, an IPFS gateway or contracts on the test network Base Sepolia. It checks them against hashes it contains. You can also load these files yourself.

### Network

The app reads the chain through public RPC endpoints and gets the pool's history from the relay. It checks every note hash against the pool. The relay can still hold back a note's memo. The note then looks missing. The Rebuild button finds it in Ethereum's logs.

Under Endpoints you can set your own node and another relay or none. A wallet that uses your node also sends the shield through it. The node's peers then see its IP address.

### Recovery

Save your account key, or the phrase of the wallet you sign in with, and two [proving files](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-pay/verificationSteps-recovery.md#sources-of-the-proving-key) (33 MB). No withdrawal works without them. The larger one, the proving key, cannot be made again. The page is stored on Ethereum.

Any account can submit your proof. If another transaction lands first, the proof expires and the page makes a new one. You can sweep your own deposit addresses without a fee. [In a test without Tacit's servers](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-pay/verificationSteps-recovery.md) the page rebuilt a balance and withdrew it from another wallet.

### Fees

The contracts take no fee. The relay charges gas plus a margin, which the page checks against a ceiling. A sweep costs at most 0.25% of the balance. The relay sweeps only balances that cover its gas.

### Anonymity set

A transaction has two slots for new notes (outputs). anon.wei fills an unused slot with a note of zero value. Wallets such as tacit.finance leave it empty, which anyone can see onchain. A withdrawal from anon.wei hides only among deposits that fill the slot too and among sweeps, which look the same in every wallet.

The chart shows more accounts than the rating counts. It includes depositors from every wallet and those who later withdrew to themselves. When a deposit address is swept, it counts the account that sent the sweep, usually the relay.
