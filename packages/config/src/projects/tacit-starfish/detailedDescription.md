Tacit Starfish lets you deposit ETH, TAC, DAI or wstETH into a private balance, pay other users privately and withdraw to any address. Inside the chain, payer, payee and amount stay hidden, and no withdrawal shows which deposit paid it. Deposits and withdrawals show address, token and amount.

No one can upgrade or pause the contracts or change the reference app, a page stored on Ethereum. Users trust Tacit's leader to include their spends. The Tacit Operations Multisig can replace TAC inside the chain and drop one of the two proof checks. Users can leave without Tacit through Ethereum, which is public and slow.

### Architecture

A note is a private record of shares in one asset's pool. Only a hash of its owner key, asset, value and a random value is published. Spending a note publishes its nullifier, a hash only the owner can compute, which marks the note spent without naming it. Each spend consumes up to two notes and creates two, and the user's device proves it. Each new note carries an encrypted memo that only its recipient can open. The chain contract, TacitBlocksV2, holds every deposit and the roots of the note tree and the nullifier tree.

### Blocks

A leader collects spends into a block and proves it twice, with the Ziren and the SP1 proof system. The chain contract accepts the block only when both verifiers accept it. Each block posts its note hashes, memos, nullifiers, deposits and exits to Ethereum, so the state rebuilds from Ethereum alone. Seat holders take turns as leader. After 20 minutes without a block, anyone may land one. Tacit's leader has landed most blocks and one other address the rest. Anyone can run a leader on a large server, since the code of both provers and the proving key are public.

### Flow

1. **Open an account.** The app makes 24 random words, which are your account. Or your wallet signs a fixed message, and the app derives the account from the signature. Nothing goes onchain.
2. **Deposit.** Your wallet sends the asset to the chain contract. Or you send it to a deposit address of your account, which Tacit's relay empties into the chain for a tip. The sender, token and amount are public. The note appears when the next block lands.
3. **Receive.** You give the payer your Tacit V2 address, a long text from the Receive tab. Or you publish it, and payers enter its short form or a .wei, .gwei or .eth name that points to it.
4. **Send.** The app proves the spend on your device and hands it to the leader's node. The block publishes its note hashes, nullifiers, encrypted memos and the new pool totals of each asset.
5. **Withdraw.** A spend names an Ethereum address and an amount, and the chain contract pays that address when the block lands. Recipient, token and amount are public.

### Keys

All keys derive from one secret, which the app keeps only while the page is open. For a new account it is 32 random bytes, written as 24 words. Whoever has the words controls the funds.

The other way in is a wallet signature over a fixed message. The message names no website, so any site can request the same signature. Contract wallets cannot sign in this way.

A Tacit V2 address holds an owner key, a scan key and an ML-KEM-768 key. Its short form is a hash that the app checks the full address against.

### Post-quantum design

Notes, nullifiers and spend proofs use only hashes. A memo opens only with both an ML-KEM-768 key and a secp256k1 key. The Ziren block proof is hash-based, while the SP1 proof ends in Groth16 on BN254. Both are required, so breaking BN254 alone forges no block. An account from a wallet signature is the exception: an attacker who breaks elliptic curves can repeat the signature of any wallet that has sent a transaction.

### App

The reference app, tacit.wei, is one HTML file stored as contract code on Ethereum, each version immutable. The reviewed version is the TacitV2Page8244 contract below. With IPFS Desktop running, `http://localhost:8080/ipfs/bafybeietpsklonwd6n3e7lztdhwpym4o3q33s6smdtyrf7oypzkci43tk4` loads the same file by its hash. Save it as HTML only. Your own node gives it too, with `cast call 0x000000007B0abD51C00a2f8ECfC625d983FD1eCA "html()(string)" --rpc-url <node> --json | jq -j '.[0]' > tacit.html`. The file's sha256 is `188fcde2e20982cc0582955c0b74a5482778dbf5ee254e0baef2ed35a6797e84`. It runs from disk, Tor Browser included.

Tacit also serves an app at tacit.finance, which has gift links and moves in ETH from a Tornado Cash note or TAC from Tacit V1, the earlier Tacit chain.

### Network

The app reads the chain from Ethereum endpoints: Tacit's, three public ones and those in an onchain registry that the Tacit Operations Multisig fills. It rebuilds every block from Ethereum's logs and compares the result with the chain contract. Before an ETH withdrawal or one with a swap, it asks at least one endpoint whether the recipient address runs code. With "Trust only my own node" in the settings, one node of yours replaces all of them. A page opened from disk forgets its settings when it closes, and a saved settings file brings them back.

Spends, fee quotes and address lookups go to the leaders the user has switched on, by default only Tacit's. Tacit's forwarders carry these requests sealed. They see the user's IP but not the request, and the leader sees the request but not the IP. If no forwarder answers, public Nostr relays carry the sealed requests. With those down too, the app reads fees from the leader directly, which shows it the IP, and asks before it sends a spend directly. A leader the user adds by its URL is reached directly and sees both. Tacit's node passes waiting spends on to a second leader.

### Swaps

A deposit of TAC, DAI or wstETH can be paid in ETH, and one of DAI in USDC, USDT, USDS, USDe or BOLD, swapped in the same transaction.

A withdrawal of DAI can arrive as ETH or one of these stablecoins, and one of wstETH as ETH. Once its block lands, a wallet finishes the swap in a public transaction, which links that wallet to the withdrawal. The app can also save the swap details on Ethereum from the connected wallet, with the same effect. A swap not finished within 6 hours can be refunded to the recipient in the withdrawn token.

### Exits

If the leader skips a withdrawal for an hour, or does not answer for about five minutes, the app offers a forced spend through Ethereum, public with the poster's address. Blocks must take it in queue order about an hour later. A block after a 7-day stall may skip it, and the user posts it again.

If it stays queued for 30 days, or up to a year behind a full queue, anyone can freeze the chain. The exodus then pays each note through hash checks alone, after its owner publishes two keys that link all their spends. The app covers every step with only an Ethereum node that serves old logs.

### Fees

Each spend pays a base fee that stays in the asset's pool and a tip to the leader that follows the gas price. A withdrawal also leaves 0.1% in the pool. Pool fees raise the value of every share.

### Anonymity set

Each asset has its own pool, and a withdrawal names its asset, so it hides only among that asset's depositors.
