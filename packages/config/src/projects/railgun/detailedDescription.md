You shield tokens on Ethereum, send them privately to other Railgun users, use them in DeFi and unshield them to any address. The pool hides sender, recipient, token and amount. It also hides which shield funds which unshield. Shields and unshields are public.

Voters who stake the RAIL token can change the pool's code or pause it. A vote takes effect {{executionDelay}} after it is called.

### Architecture

Your balance is a set of encrypted notes. Their hashes sit in public trees shared by all tokens. A new tree starts after 65,536 notes. Spending a note publishes its nullifier, a mark that blocks a second spend, and the number of its tree. A zero-knowledge proof shows that you own the note without revealing which one it is.

### Flow

1. **Shield**: You send tokens to the pool, which creates a note for your private Railgun (0zk) address. Your address, token and amount are public.
2. **Transfer**: Your wallet proves the spend on your device. A broadcaster, reached over the [Waku network](https://docs.railgun.org/wiki/learn/privacy-system/community-broadcasters), submits it. It pays the gas and takes its fee in a private note.
3. **DeFi**: One transaction unshields tokens to an adapter contract, runs the calls and shields the results. Tokens and amounts of the calls are public.
4. **Unshield**: The pool pays out to any address. Recipient, token and amount are public.

### Keys

Your recovery phrase derives a spending key and a viewing key. You can share the viewing key, which discloses all your private transactions. If you lose the phrase, the balance is lost. A phrase from Railway, another Railgun wallet, opens the same balance in RailOxide, the wallet we rate. Railway's screening server can still link your earlier notes.

### App

RailOxide is a desktop wallet with built-in Tor. Each read that names one of your addresses gets its own Tor circuit.

A Private Proof of Innocence (PPoI) shows that your notes descend only from shields a screening list has accepted. RailOxide requires one for every spend and builds it from a local copy of the list.

Without a broadcaster, your own public account can submit. On Ethereum that account needs no ETH: the transaction pays a [block builder](https://github.com/triamazikamno/railoxide/blob/07e644780d065f32dc9fb8cd891f7941955379a6/crates/wallet-ops/src/settings/effective.rs#L12-L15) from the private balance.

### Swaps

RailOxide swaps through [CoW Protocol](https://docs.cow.fi/). Each swap uses a fresh account by default. The account signs an order that contains the unshield. At settlement the order unshields, trades and shields the proceeds, or CoW pays them to an address you name. The cross-chain services [Across and NEAR Intents](https://github.com/triamazikamno/railoxide/blob/07e644780d065f32dc9fb8cd891f7941955379a6/crates/wallet-ops/src/bridge/mod.rs#L1-L11) can deliver them on another chain.

An order publishes the nullifiers of its notes before it fills. If it never fills, a later spend of those notes is linked to it.

### Exits

If RailOxide or its screening list disappears, your own software can rebuild your notes from the recovery phrase and Ethereum's logs. The account that submits the transaction is public. Gas paid from the wallet that shielded can link it to the unshield.

### Fees

The pool charges {{shieldFee}} on shields and {{unshieldFee}} on unshields, paid to the Railgun treasury. Broadcasters set their own fee.
