You shield ETH into a private balance, pay any Tacit address and withdraw any part to any address. Who pays whom and how much stays hidden inside the pool. A withdrawal does not show which deposit paid for it.

Tacit's relay submits your transactions by default. You can also send them from a wallet.

### Architecture

A note is a private record of ETH. A nullifier marks a note as spent without naming it. Each new note carries a memo with its value, which only the recipient's view key opens. Your app finds your notes by trying to decrypt every memo on your device.

### Deposit addresses

A deposit address is an ordinary address derived from your keys. Anyone can pay it. Anyone can sweep its balance into the pool as a note for you. These addresses release only ETH. Other tokens sent there are stuck.

### Flow

1. **Sign in**: Your wallet signs a fixed message. The page derives your Tacit keys from the signature. Nothing goes onchain.
2. **Shield**: You deposit from your wallet into your own account or straight into another one. Your address and the amount are public.
3. **Send**: The page makes the proof on your device and the relay submits it. Nullifiers, note hashes and encrypted memos become public.
4. **Withdraw**: The relay submits your proof. The pool pays the address you chose and takes the relay's fee from your balance. Recipient and amount are public. The change stays a note.

### Keys

Anyone with your sign-in signature controls the funds.

You can paste a random 64-character key instead, which no wallet signature reveals.

### App

anon.wei is one HTML page stored as contract code on Ethereum. [Check the page by its hash](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-pay/verificationSteps-app.md) and open your saved copy. To make proofs, the page downloads files from tacit.finance, GitHub, an IPFS gateway or contracts on test networks. It checks them against hashes it contains. You can also load these files yourself.

### Network

The app reads the chain through public RPC endpoints and gets the pool's history from the relay.

Under Endpoints you can set your own node and another relay or none.

### Recovery

Save your account key, or the phrase of the wallet you sign in with, and two [proving files](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-pay/verificationSteps-recovery.md#sources-of-the-proving-key) (33 MB). No withdrawal works without them. The larger one, the proving key, cannot be made again. The page is stored on Ethereum.

Any account can submit your proof. [In a test without Tacit's servers](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-pay/verificationSteps-recovery.md) the page rebuilt a balance and withdrew it from another wallet.

### Fees

The contracts take no fee. The relay charges gas plus a margin.

### Anonymity set

The chart shows more accounts than the rating counts. It includes depositors from every wallet and those who later withdrew to themselves.
