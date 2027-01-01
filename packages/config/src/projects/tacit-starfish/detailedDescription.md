Tacit Starfish lets you deposit ETH, TAC, DAI or wstETH into a private balance, pay other users and withdraw to any Ethereum address. Payer, payee and amount stay hidden inside the chain. No withdrawal shows which deposit paid it.

Ethereum accepts a block only with two validity proofs and all data needed to rebuild the chain. No key can change the contracts or the code of the reference app, a page stored on Ethereum. Leaders decide which payments enter a block. Tacit, the publisher of the app, runs the main one.

### Architecture

A note is a private record of shares in one asset's pool. Only a hash of it is published. Spending a note publishes its nullifier, a hash only the owner can compute. It marks the note as spent without naming it.

Each payment spends up to two notes and creates two. Each new note carries a memo for its recipient, encrypted with both ML-KEM-768 and elliptic curves. The chain contract, TacitBlocksV2, holds every deposit and the roots of the trees of notes and nullifiers.

### Blocks

A leader collects payments into a block and proves it twice, with the Ziren and the SP1 proof system. Each block posts its note hashes, memos, nullifiers, deposits and withdrawals to Ethereum.

Whoever locks TAC gets a seat. Seat holders take turns as leader. After 20 minutes without a block, anyone can submit one. If you post a payment to Ethereum, anyone may submit the next block 80 minutes later. Tacit's leader has landed most blocks and one other address the rest. Anyone can run a leader on a large server, since both provers and the proving key are public.

### Flow

1. **Open an account**: The app makes 24 random words, which are your account. Nothing goes onchain.
2. **Deposit**: Your wallet sends the asset to the chain contract. You can also pay a deposit address of your account, which Tacit's relay empties into the chain for a tip. The sender, the token and the amount are public. The note appears when the next block lands.
3. **Receive**: You give the payer your Tacit V2 address, a long text from the Receive tab. Once you publish it, payers can enter its short form or a .wei, .gwei or .eth name whose `tacit2` text record holds it.
4. **Send**: The app proves the payment on your device and hands it to the leader. The block publishes note hashes, nullifiers, encrypted memos and the new pool totals.
5. **Withdraw**: A payment names an Ethereum address and an amount. The chain contract pays that address when the block lands. Recipient, token and amount are public. The withdrawal hides only among depositors of that token.

### Keys

All keys derive from one secret, which the app keeps only while the page is open. For a new account it is 32 random bytes, written as 24 words. Whoever has the words controls the funds.

An account can also come from a wallet signature over a fixed message. The message names no website. Any site can request the same signature. An attacker who breaks elliptic curves can repeat it for any wallet that has sent a transaction. Contract wallets cannot sign in this way.

### App

The reference app, tacit.wei, is one HTML file stored as code of the TacitV2Page8244 contract. A new version needs a new contract. The gateway w4eth.io [serves the file](https://0x000000007b0abd51c00a2f8ecfc625d983fd1eca.w4eth.io/) straight from that contract. Your own Ethereum node can [return the same bytes](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-starfish/verificationSteps-network.md#two-copies-of-one-file).

Firefox connects no wallet to a file opened from disk. Wallets connect to a copy in IPFS Desktop.

### Network

The app reads the chain from Tacit's Ethereum endpoint, three public ones and those in an onchain registry. It rebuilds every block from Ethereum's logs and compares the result with the chain contract. The endpoints also report what a pool share is worth. Before an ETH withdrawal the app asks one of them whether the recipient address runs code.

Payments, fee quotes and address lookups go to the leaders you switch on, by default only Tacit's. Tacit's forwarders pass these requests on in sealed form. A forwarder sees your IP address and the leader sees the request. Tacit runs both. If no forwarder answers, public Nostr relays carry the sealed requests. If these fail too, the app reads fees from the leader directly and asks you before it sends a payment that way.

You can add a leader by its URL. The app contacts it directly. Tacit's node also passes waiting payments to a second leader. That leader publishes no address you could add.

### Your own node

With "Trust only my own node" in the settings, your node replaces all Ethereum endpoints. No one else can then understate what your share is worth.

A page opened from disk forgets its settings when it closes. A saved settings file restores them.

### Swaps

The app can swap other tokens into a deposit and a withdrawal into other tokens. After a withdrawal, a wallet finishes the swap in a public transaction. That links the wallet to the withdrawal. If no one finishes the swap within 6 hours, the recipient can be refunded in the withdrawn token.

### Recovery

Save the 24 words. The page is stored on Ethereum, and you can enter its settings again.

Without a leader, post the payment to Ethereum yourself. Someone with a large server must then build the block that includes it. The app offers this under "Skip leaders" and right after a leader refuses. It also offers it after about five minutes without an answer, or when no block includes an accepted payment within an hour. It costs 0.001 to 0.01 ETH plus gas. It shows the sending wallet and a withdrawal's recipient and amount. After an hour the next block has to include it in queue order. If blocks stood still for 7 days, the next one may skip it. You then post it again.

### Closing the chain

If a posted payment waits 30 days, or up to a year behind a full queue, anyone can close the chain for good. You then withdraw each note from the contract, in the page under Emergency exit. This takes a day and an Ethereum node that serves old logs. This exit publishes two keys that link all your payments. [Both ways ran](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-starfish/verificationSteps-recovery.md) on a fork without Tacit's servers, the posted payment without real block proofs.

### Fees

Each payment leaves a base fee in the asset's pool and pays the leader a tip that follows the gas price. A withdrawal also leaves 0.1% in the pool. Pool fees raise the value of every share.
