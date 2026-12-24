Tacit Starfish lets you deposit ETH, TAC, DAI or wstETH into a private balance, pay other users and withdraw to any Ethereum address. Payer, payee and amount stay hidden inside the chain. No withdrawal shows which deposit paid it. Deposits and withdrawals show address, token and amount.

Ethereum accepts a block only with two validity proofs and all data needed to rebuild the chain. No key can change the contracts or the reference app, a page stored on Ethereum. Leaders decide which payments enter a block.

### Architecture

A note is a private record of shares in one asset's pool. Only a hash of its owner key, asset, value and a random value is published. Spending a note publishes its nullifier, a hash only the owner can compute, which marks the note spent without naming it.

Your device proves each payment, which spends up to two notes and creates two. Each new note carries an encrypted memo for its recipient. The chain contract, TacitBlocksV2, holds every deposit and the roots of the note tree and the nullifier tree.

A withdrawal names its asset and hides only among that asset's depositors.

### Blocks

A leader collects payments into a block and proves it twice, with the Ziren and the SP1 proof system. Each block posts its note hashes, memos, nullifiers, deposits and withdrawals to Ethereum.

Seat holders take turns as leader. After 20 minutes without a block, anyone can submit one. Tacit's leader has landed most blocks and one other address the rest. Anyone can run a leader on a large server, because the code of both provers and the proving key are public.

### Flow

1. **Open an account.** The app makes 24 random words, which are your account. It can also derive the account from a wallet signature. Nothing goes onchain.
2. **Deposit.** Your wallet sends the asset to the chain contract. Your address, the token and the amount are public. The note appears when the next block lands.
3. **Receive.** You give the payer your Tacit V2 address, a long text from the Receive tab. Once you publish it, payers can enter its short form or your .wei, .gwei or .eth name.
4. **Send.** The app proves the payment on your device and hands it to the leader. The block publishes note hashes, nullifiers, encrypted memos and the new pool totals.
5. **Withdraw.** A payment names an Ethereum address and an amount. The chain contract pays that address when the block lands. Recipient, token and amount are public.

### Keys

All keys derive from one secret, which the app keeps only while the page is open. For a new account it is 32 random bytes, written as 24 words. Whoever has the words controls the funds.

An account can also come from a wallet signature over a fixed message. The message names no website, which lets any site request the same signature. Contract wallets cannot sign in this way.

A Tacit V2 address holds an owner key, a scan key and an ML-KEM-768 key. Its short form is a hash that the app checks the full address against.

### Post-quantum design

Notes, nullifiers and payment proofs use only hashes. A memo opens only with both an ML-KEM-768 key and a secp256k1 key. The Ziren block proof is hash-based, while the SP1 proof ends in Groth16 on BN254.

An account from a wallet signature is weaker. An attacker who breaks elliptic curves can repeat the signature of any wallet that has sent a transaction.

### App

The reference app, tacit.wei, is one HTML file stored as code of the TacitV2Page8244 contract. A new version needs a new contract. The gateway w4eth.io [serves the file](https://0x00000009daff44d0496aa5e2c3c0ef133b2e4abb.w4eth.io/) straight from that contract. It runs from disk, Tor Browser included. Wallets reach it only through a copy in IPFS Desktop.

The sha256 of the file is `4e966f5265fb3f13d3f03abce64d6bde37f52fa5e24969b9bda3178216f4c756`. Your own Ethereum node returns the same file with `cast call 0x00000009DaFf44d0496AA5E2C3c0eF133B2E4Abb "html()(string)" --rpc-url <node> --json | jq -j '.[0]' > tacit.html`.

Tacit also serves an app at tacit.finance. It has gift links and moves in ETH from a Tornado Cash note or TAC from Tacit V1, the earlier Tacit chain.

### Network

The app reads the chain from Tacit's Ethereum endpoint, two public ones and those in an onchain registry. It rebuilds every block from Ethereum's logs and compares the result with the chain contract. With "Trust only my own node" in the settings, your node replaces all of them. A page opened from disk forgets its settings when it closes. A saved settings file restores them.

Payments, fee quotes and address lookups go to the leaders you switch on, by default only Tacit's. You can add a leader by its URL. Tacit's node passes waiting payments on to a second leader.

### Swaps

A deposit of TAC, DAI or wstETH can be paid in ETH, and one of DAI in USDC, USDT, USDS, USDe or BOLD. The swap happens in the same transaction.

A withdrawal of DAI can arrive as ETH or one of these stablecoins, and one of wstETH as ETH. Once its block lands, a wallet finishes the swap in a public transaction, which links that wallet to the withdrawal. Saving the swap details on Ethereum links the connected wallet too. A swap not finished within 6 hours can be refunded to the recipient in the withdrawn token.

### Exits

If the leader skips a withdrawal for an hour, or does not answer for about five minutes, the app offers to post it to Ethereum for 0.001 to 0.01 ETH. The transaction shows recipient, amount and the wallet that posts it. Blocks must take it in queue order after an hour. A block after a 7-day stall can skip it. You then post it again.

If a payment stays queued for 30 days, or up to a year behind a full queue, anyone can freeze the chain. You then prove each note with hashes alone and publish two keys that link all your payments. This needs an Ethereum node that serves old logs.

### Fees

Each payment leaves a base fee in the asset's pool and pays the leader a tip that follows the gas price. A withdrawal also leaves 0.1% in the pool. Pool fees raise the value of every share.
