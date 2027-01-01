You move tokens into one pool contract on Ethereum and hold them as private notes in a wallet on your device. From there you pay other Railgun users, trade in DeFi or withdraw to any address.

### Architecture

Your balance is a set of encrypted notes. Their hashes sit in public trees. A new tree starts after 65,536 notes. Spending a note publishes the number of its tree and a mark that prevents a second spend, the nullifier. What remains of the note returns as a new note in the newest tree. A zero-knowledge proof shows that you own the spent note without revealing which one it is.

### Flow

1. **Shield**: You send tokens to the pool, which creates a note for your private Railgun (0zk) address. Your address, token and amount are public.
2. **Transfer**: Your wallet proves the spend on your device. A broadcaster, reached over the [Waku network](https://docs.railgun.org/wiki/learn/privacy-system/community-broadcasters), submits it. It pays the gas and takes its fee in a private note.
3. **DeFi**: One transaction unshields tokens to an adapter contract, runs the calls and shields the results. Tokens and amounts of the calls are public.
4. **Unshield**: The pool pays out to any address. Recipient, token and amount are public.

### Keys

Your recovery phrase derives a spending key and a viewing key. You can share the viewing key, which discloses all your private transactions. If you lose the phrase, the balance is lost. A phrase from Railway, another Railgun wallet, opens the same balance in RailOxide, the wallet we rate. The server that screened your notes for Railway can still link them.

### App

RailOxide is a desktop wallet with built-in Tor. On public endpoints, each read that names one of your addresses takes its own route through Tor.

A Private Proof of Innocence (PPoI) shows that your notes descend only from shields a screening list has accepted. RailOxide adds such a proof to every spend and builds it from a local copy of the list.

Without a broadcaster, your own public account can submit. On Ethereum that account needs no ETH, since your private balance pays the gas to [the company that builds the block](https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/crates/wallet-ops/src/settings/effective.rs#L12-L15).

### Swaps

RailOxide swaps through [CoW Protocol](https://docs.cow.fi/). Each swap uses a fresh account by default. The account signs an order that contains the unshield. When the order fills, it unshields, trades and shields the proceeds, or CoW pays them to an address you name. The cross-chain services [Across and NEAR Intents](https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/crates/wallet-ops/src/bridge/mod.rs#L1-L11) can deliver them on another chain. Skip swaps through NEAR Intents. Intents Technology, which runs its swap service 1Click, can [freeze a swap](https://docs.near-intents.org/security-compliance/terms-of-service) while it holds your funds.

An order publishes the nullifiers of its notes before it fills. If it never fills, a later spend of those notes is linked to it.

### Recovery

If RailOxide or its screening list disappears, [a script](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/railgun/verificationSteps-recovery.md#withdraw-from-the-command-line) with Railgun's released library rebuilds your notes from the recovery phrase and Ethereum's logs. It then withdraws them. The account that submits the transaction is public. Gas paid from the wallet that shielded can link it to the unshield.

### Fees

The pool charges {{shieldFee}} on shields and {{unshieldFee}} on unshields, paid to the Railgun treasury.
