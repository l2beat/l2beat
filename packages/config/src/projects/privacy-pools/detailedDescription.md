Privacy Pools lets the user withdraw ETH or ERC-20 tokens in full or in parts, to an address with no visible link to their deposit. Only deposits that 0xbow's association set provider (ASP) currently approves can leave privately. Depositors, recipients, amounts and timing stay public.

Users trust 0xbow, which runs the ASP, and the {{multisigStats}} multisig that can upgrade the Entrypoint without delay. The ASP can withhold approval for any deposit or remove it at any time. Exiting is permissionless: the depositing address can always ragequit its funds from the immutable pools, in public.

### Flow

1. **Deposit.** You send funds through the Entrypoint, which keeps the vetting fee and adds a commitment to the asset's pool. Your address and the amount are public.
2. **Approval.** The ASP adds the deposit's label to its approved list, usually within hours. It posts the list's root onchain and the list itself on IPFS.
3. **Withdraw.** The app proves that you own an approved, unspent deposit without revealing which. A relayer submits the proof and pays the gas for a fee from the withdrawal. What you leave in the pool stays behind as a change note.

### Keys

All notes derive from one recovery phrase. Each note's secrets are signatures of one key under that phrase, which signs no transaction. A private account can have a phrase of its own, apart from the wallet's. Losing the phrase loses the funds.

### App

Ambire is an open-source wallet extension for Chromium browsers. The Chrome Web Store build updates itself, and each GitHub release ships the same build as a zip, from [public source](https://github.com/AmbireTech/extension/tree/4eb37040e8a275d508bf5b5413539fa5d6f508a7). Max privacy turns off Ambire's other services and every network but Ethereum. The app syncs every pool from a signed copy on fatlabs' CDN, then from its RPC, Ambire's own by default. Withdrawals go through Fast Relay or Cloaked Relay, whichever quotes lower, with no way to submit one yourself. Accounts do not move between Ambire and v1.privacypools.com, since the two derive notes differently.

### Exits

**Ragequit.** The depositing address can take out a note's funds at any time, approved or not, directly from the pool. It reveals which deposit the funds belong to, and for a change note, the withdrawal that left it.

### Compliance

The ASP screens each depositing address before approving its deposit, under 0xbow's own due diligence. It may ask for a Proof of Association, which 0xbow's [separate app](https://tornado.0xbow.io) creates for Tornado Cash withdrawals. Every withdrawal must prove against the ASP's latest [approved list](#privacy-approved-list), so a later list can revoke an earlier approval. A deposit without approval can leave only by ragequit.

### Fees

Deposits pay a vetting fee, which the Entrypoint owner can withdraw. Relayers set their own fee per withdrawal, within a cap per asset:
{{feeSummary}}

A withdrawal the user submits directly pays no relayer fee.

### Anonymity set

Each pool has its own set: the approved deposits whose notes hold at least the withdrawn amount. Smaller withdrawals from larger pools hide among more deposits.
