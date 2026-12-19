You shield tokens on Ethereum, send them privately to other Railgun users, use them in DeFi and unshield them to any address. Sender, recipient, token and amount stay hidden inside the pool, including which shield funds which unshield. Shields and unshields are public.

No operator holds a key into the pool. RAIL stakers govern the core contract through a DAO. Upgrades wait {{executionDelay}}. Two key setters stage the verification keys that voters authorize. A pause can block withdrawals.

### Architecture

Balances are encrypted notes in a public tree of commitments. Spending a note publishes its nullifier, and a zk-SNARK proves the spend without revealing which note it was. Each note is encrypted to the recipient's 0zk address.

### Flow

1. **Shield.** You send tokens to the pool, which creates a note for your 0zk address. Your address, token and amount are public.
2. **Transfer.** Your wallet proves the spend locally. A [broadcaster](https://docs.railgun.org/developer-guide/wallet/transactions/unshielding), reached over the [Waku network](https://docs.railgun.org/wiki/learn/privacy-system/community-broadcasters), submits it and pays the gas for a fee paid in a private note.
3. **DeFi.** A DeFi bundle unshields tokens to an adapter contract, runs the calls and shields the results back in one transaction. Tokens and amounts of the calls are public.
4. **Unshield.** The pool pays out to any address. Recipient, token and amount are public.

### Keys

The user's wallet derives spending and viewing keys from a recovery phrase. The user can share a read-only viewing key, which discloses all their private transactions. Losing the spending key and its recovery phrase leaves the balance inaccessible.

### App

RailOxide routes sensitive calls over separate Tor circuits. It builds Private Proofs of Innocence (PPoI) from local copies of screening lists. You can submit from a public account that pays for gas. On Ethereum, a public account without ETH can submit too, and the transaction pays a [block builder](https://github.com/triamazikamno/railoxide/blob/ef96f15b6d288c17643dc541179f44bf2cf6bb47/crates/wallet-ops/src/settings/effective.rs#L12-L15) from the private balance.

### Swaps

The app swaps through [CoW Protocol](https://docs.cow.fi/). Each swap uses a fresh swap account as its adapter. A broadcaster submits the account's EIP-7702 delegation to RelayAdapt7702. The account signs a CoW order, which the app sends over a separate Tor circuit. The order carries the signed unshield, so its nullifiers are public before it fills. At settlement the account unshields, trades and shields the proceeds back, or CoW pays them to an address the user names. [Across or NEAR Intents](https://github.com/triamazikamno/railoxide/blob/ef96f15b6d288c17643dc541179f44bf2cf6bb47/crates/wallet-ops/src/bridge/mod.rs#L1-L11) can deliver them on another chain instead. The account ties the setup to the swap, and an unfilled order to the later spend of its notes.

### Compliance

Screening happens offchain. A [PPoI](https://docs.railgun.org/wiki/assurance/private-proofs-of-innocence) proves that a note descends only from shields a list provider accepted. The default list screens shields with Chainalysis's sanctions API. Broadcasters on Ethereum require a PPoI. RailOxide checks the status of each note before selecting it for a payment or unshield.

### If the list service disappears

The contract checks a proof of ownership and a note’s inclusion in the pool. It requires no PPoI. A separate client can recover notes from your phrase and Ethereum logs. The recipient may also need that client to spend the payment. Anyone can see which account submits each transaction. Paying gas from the wallet that shielded the funds can link it to the withdrawal.

### Fees

Shields pay a protocol fee of {{shieldFee}} and unshields {{unshieldFee}}, both to the Railgun Treasury. The NFT fee is {{nftFee}}. Broadcasters charge their own fee per transaction.

### Anonymity set

Each token has its own anonymity set. Private transfers between users mix their notes within it.
