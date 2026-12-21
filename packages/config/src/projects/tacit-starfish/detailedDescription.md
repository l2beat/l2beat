Tacit Starfish lets you deposit ETH, TAC, DAI or wstETH into a private balance, pay other users privately and withdraw to any address. Inside the chain, payer, payee and amount stay hidden, and no withdrawal shows which deposit paid it. Deposits and withdrawals show address, token and amount.

No one can upgrade or pause the contracts. Users trust Tacit's leader to include their spends and Tacit's website to serve the app that holds their key. The Tacit Operations Multisig can replace TAC inside the chain and drop one of the two proof checks. Users can leave without Tacit through Ethereum, which is public and slow.

### Architecture

A note is a private record of shares in one asset's pool. Only a hash of its owner key, asset, value and a random value is published. Spending a note publishes its nullifier, a hash only the owner can compute, which marks the note spent without naming it. Each spend consumes two notes and creates two, and the user's device proves it. Each new note carries an encrypted memo that only its recipient can open. The chain contract, TacitBlocksV2, holds every deposit and the roots of the note tree and the nullifier tree.

### Blocks

A leader collects spends into a block and proves it twice, with the Ziren and the SP1 proof system. The chain contract accepts the block only when both verifiers accept it. Each block posts its note hashes, memos, nullifiers, deposits and exits to Ethereum, so the state rebuilds from Ethereum alone. Seat holders take turns as leader. After 20 minutes without a block, anyone may land one. Tacit's leader has landed every block so far.

### Flow

1. **Sign in.** Your wallet signs a fixed message, and the app derives your Starfish key from the signature. Nothing goes onchain.
2. **Deposit.** Your wallet sends the asset to the chain contract. Your address, the token and the amount are public. The note appears when the next block lands.
3. **Receive.** You publish your Starfish address on a .wei name in a public transaction. Or you share a deposit box, an address anyone can pay publicly that your wallet then deposits into the chain. Or a payer sends a gift link, which whoever holds it claims with a private send.
4. **Send.** The app proves the spend on your device and hands it to the leader's node. The block publishes only note hashes, nullifiers and encrypted memos.
5. **Withdraw.** A spend names an Ethereum address and an amount, and the chain contract pays that address when the block lands. Recipient, token and amount are public.

### Keys

All keys derive from one signature of the user's wallet over a fixed message. Whoever obtains that signature controls the funds. The message names no website, so any site can request the same signature. Contract wallets cannot sign in. The app keeps the Starfish key in the browser for 7 days and reopens it only while the same wallet account is connected. A Starfish address holds an owner key, a scan key and an ML-KEM-768 key. The app does not display it.

### Post-quantum design

Notes, nullifiers and spend proofs use only hashes. A memo opens only with both an ML-KEM-768 key and a secp256k1 key. The Ziren block proof is hash-based, while the SP1 proof ends in Groth16 on BN254. Both are required, so breaking BN254 alone forges no block. The sign-in is the exception: an attacker who breaks elliptic curves can repeat the signature of any wallet that has sent a transaction.

### App

The app is two pages on tacit.finance: a card on the Starfish page and a wallet page with the recovery tools. Tacit serves them at each visit. The repository holds the built pages, which a user can serve from their own computer instead. A deposit of TAC, DAI or wstETH can be paid in ETH, and one of DAI in USDC, USDT or USDS, swapped in the same transaction. The app also moves in ETH from a Tornado Cash note or TAC from Tacit V1, the earlier Tacit chain. Tacit's relay submits the move, so the user's wallet sends no transaction.

### Network

Calls to the leader's node and reads of chain state go encrypted through Tacit's two forwarders, padded to fixed sizes. A forwarder stamps each call with a client token made from the caller's IP range and the UTC day. If the forwarders fail, the app refuses node calls and sends chain reads to public nodes. The app has no setting for the user's own Ethereum node.

### Exits

If the leader skips a withdrawal for an hour, the app offers a forced spend through Ethereum, public with the poster's address. Blocks must take it in queue order about an hour later. A block after a 7-day stall may skip it, and the user posts it again. If it stays queued for 30 days, or up to a year behind a full queue, anyone can freeze the chain. The exodus then pays each note through hash checks alone, after its owner publishes two keys that link all their spends. The app covers the freeze and the claim, not the final payout call.

### Compliance

No contract, node or app page checks an address against a list. The app offers no viewing key or other tool to disclose a user's history.

### Fees

Each spend pays a base fee that stays in the asset's pool and a tip to the leader that follows the gas price. A withdrawal also leaves 0.1% in the pool. Pool fees raise the value of every share.

### Anonymity set

Each asset has its own pool, and a withdrawal names its asset, so it hides only among that asset's depositors. Caps set by the Tacit Operations Multisig limit how much each pool takes in.
