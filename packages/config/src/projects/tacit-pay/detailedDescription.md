You shield ETH into a private balance, pay any Tacit address and withdraw any part to any address. Who pays whom and how much stays hidden inside the pool. A withdrawal does not show which deposit paid for it. Deposits and withdrawals show address and amount.

The contracts have no owner, pause or upgrade. Tacit's relay submits your transactions by default. You can also send them from a wallet. The Z DAO, a token vote, controls the app's name, its default relay and its RPC endpoints.

### Architecture

A note is a private record of ETH. Onchain it is a hash of its value, its owner's key and a random value. The TacitEvmPool holds all deposits, a tree of note hashes and the spent nullifiers. A nullifier marks a note as spent without naming it. One proof spends up to two notes and creates up to two. Each new note carries a memo with its value, encrypted to the recipient's view key. Your app finds your notes by trying to decrypt every memo on your device.

### Deposit addresses

A deposit address is an ordinary address derived from your keys. Anyone can pay it. Anyone can sweep its balance into the pool as a note for you. The app issues a new one for each payer who asks. A payment link names one deposit address and carries a signature by your view key. These addresses release only ETH. Other tokens sent there are stuck.

### Flow

1. **Sign in**: Your wallet signs a fixed message. The page derives your Tacit keys from the signature. Nothing goes onchain.
2. **Shield**: You deposit from your wallet, or pay one of your deposit addresses from any wallet and let the relay sweep it. Your address and the amount are public.
3. **Send**: The page makes the proof on your device and the relay submits it. Nullifiers, note hashes and encrypted memos become public.
4. **Withdraw**: The relay submits your proof. The pool pays the address you chose and takes the relay's fee from your balance. Recipient and amount are public. The change stays a note.

### Keys

By default all keys come from one wallet signature over a fixed message. Anyone with that signature controls the funds. Breaking elliptic curves lets an attacker repeat it for any wallet that has sent a transaction. Contract wallets cannot sign in.

You can paste a random 64-character key instead, which no wallet signature reveals. If you lose the key, the funds are lost.

A .wei, .gwei or .eth name can publish your Tacit address in its `finance.tacit` text record. Payers can then pay the name.

### App

anon.wei is one HTML page stored as contract code on Ethereum. No one can change a published version. The reviewed one is the TacitPay8244 contract below. anon.wei.limo is a gateway that serves whichever version the Z DAO names. [Check the page by its hash](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-pay/verificationSteps-app.md) and open your saved copy. The page checks the proving files it downloads against hashes it contains.

### Network

The app reads the chain through public RPC endpoints and gets the pool's history from the relay. It checks every note hash against the pool. The relay can still hold back a note's memo, which makes the note look missing. The Rebuild button finds it in Ethereum's logs.

Under Endpoints you can set your own node and another relay or none. A wallet that uses your node also sends the shield through it, which shows the node's IP address to its peers.

### Exits

Any account can submit your proof. If another transaction lands first, the proof expires and the page makes a new one. Any account can sweep a deposit address. You can sweep your own without a fee.

### Fees

The contracts take no fee. The relay charges gas plus a margin, which the page checks against a ceiling. A sweep costs at most 0.25% of the balance. The relay sweeps only balances that cover its gas.

### Anonymity set

anon.wei fills every unused output of a transaction with a note of zero value. Wallets such as tacit.finance leave it empty, which anyone can see onchain. A withdrawal from anon.wei hides only among deposits of the same kind and sweeps, which look the same in every wallet.

The chart shows more accounts than the rating counts. It includes depositors from every wallet and those who later withdrew to themselves. For a sweep it counts the sender, usually the relay.
