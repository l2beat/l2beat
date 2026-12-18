Tacit Starfish lets you deposit ETH, TAC, DAI or wstETH into a private balance, pay other users privately and withdraw to any address. Inside, who pays whom and how much stays hidden, and a withdrawal does not show which deposit paid it. Deposits and withdrawals show address, token and amount.

The contracts have no owner, pauser or upgrader. Users trust Tacit's leader, the only party that builds and proves blocks today, to include their spends. They trust Tacit's website for the app that holds their key. The Tacit Operations Multisig can replace TAC inside the chain and drop one of the two proof checks. Users can leave without Tacit through Ethereum, which is public and slow.

### Architecture

A note is a private record of shares in one asset's pool. Only a hash of its owner key, asset, value and a random value is published. Spending a note publishes its nullifier, a hash only the owner can compute, which marks the note spent without naming it. Each spend takes two notes and creates two, proven on the user's device. Each new note carries a 1,152-byte memo that only its recipient can open. The TacitBlocksV2 contract holds every deposit, the root of the note tree and the nullifier tree.

### Blocks

A leader collects spends into a block and proves it twice, with the Ziren and the SP1 proof system. The contract accepts the block only when both verifiers accept it. The block's note hashes, memos, nullifiers, deposits and exits are posted to Ethereum in sorted lists, so the state rebuilds from Ethereum alone. Seat holders take turns as leader, and an address of Tacit holds 10 standing seats. After 20 minutes without a block, anyone may land one. Tacit's leader has landed every block so far.

### Flow

1. **Sign in.** Your wallet signs a fixed message, and the app derives your Starfish key from the signature. Nothing goes onchain.
2. **Deposit.** Your wallet sends the asset to the chain contract or its zap. Your address, the token and the amount are public. The note appears when the next block lands.
3. **Send.** The app proves the spend on your device and hands it to the leader's node. The block publishes note hashes, nullifiers and memos.
4. **Withdraw.** A spend names an Ethereum address and an amount, and the leader pays it out when the block lands. Recipient, token and amount are public.
5. **Receive.** You publish your Starfish address on a .wei name in a public transaction, or share a deposit box that anyone can pay publicly.

### Keys

All keys derive from one signature of the user's wallet over a fixed message. Whoever obtains that signature controls the funds, and the message names no website. Contract wallets cannot sign in. The app keeps the key in the browser for 7 days and reopens it while the wallet gives the same account. A Starfish address holds an owner key, a scan key and an ML-KEM-768 key. The app does not display it, so a payer needs the payee's .wei name.

### Post-quantum design

Notes, nullifiers and spend proofs use only hashes. A memo opens only with both an ML-KEM-768 key and a secp256k1 key. The Ziren block proof is hash-based, while the SP1 proof ends in Groth16 on BN254. Both are required, so breaking BN254 alone forges no block. The sign-in undoes this for privacy. The account key comes from a wallet signature, which an attacker who breaks elliptic curves can repeat after that wallet has sent a transaction.

### App

The app is two pages on tacit.finance: a card on the Starfish page and a wallet page with the recovery tools. Tacit serves them at each visit. The served files equal the public source, and the wallet's WebAssembly core rebuilds from it byte for byte. The app has no setting for the user's own node. The card can swap ETH into another asset on the way in, through two swap contracts. It also moves in ETH from a Tornado Cash note or TAC from Tacit V1, the earlier Tacit chain, through Tacit's relay.

### Network

Calls to the leader's node and reads of chain state travel sealed through Tacit's two forwarders, padded to fixed sizes. A forwarder stamps each call with a token made from the caller's network and the day. Block logs come from public RPC nodes in plain requests that name only block heights. If the forwarders fail, the app refuses node calls and sends chain reads to public nodes.

### Exits

If the leader leaves a withdrawal out of its blocks for an hour, the app offers to post it to Ethereum, which publishes the spend with the poster's address. About an hour after posting, blocks must process it in queue order. A block after a 7-day stall may skip it, and the user posts it again. If it stays in the queue for 30 days, anyone can freeze the chain. Each note then leaves through hash checks alone, after its owner publishes a key that links their spends. A queue filled ahead of the forced spend can stretch the 30 days to a year. The app covers the freeze and the claim, but not the final payout call.

### Fees

Each spend pays a small base fee that stays in the asset's pool, and a tip to the leader that follows the gas price. At review the app quoted 0.0008 to 0.0015 ETH for a deposit, a send or a withdrawal. A withdrawal leaves 0.1% in the pool. Pool fees raise the value of every share.

### Anonymity set

A withdrawal hides among the depositors of its asset. Each asset has its own pool, and a withdrawal names its asset. Caps set by the Tacit Operations Multisig limit how much each pool takes in. Deposits earn points, with a boost for early ones.
