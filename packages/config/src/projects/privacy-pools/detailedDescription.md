You deposit ETH or ERC-20 tokens and withdraw to a fresh address. The withdrawal hides which deposit you spent. You can withdraw in parts. Only deposits that 0xbow's association set provider (ASP) currently approves can leave privately. Depositors, recipients, amounts and timing stay public.

Users trust 0xbow, which runs the ASP, and the {{multisigStats}} multisig that can upgrade the Entrypoint without delay. The ASP can withhold approval for any deposit or remove it at any time. The immutable pools let depositors exit publicly without permission, an option called ragequit.

### Flow

1. **Deposit.** You send funds through the Entrypoint, which keeps the vetting fee and adds a commitment to the asset's pool. Your address and the amount are public.
2. **Approval.** The ASP adds the deposit's label to its approved list, usually within hours. It posts the list's root onchain and the list itself on IPFS.
3. **Withdraw.** The app proves that you own an approved, unspent deposit without revealing which. A relayer submits the proof and pays the gas for a fee from the withdrawal. What you leave in the pool stays behind as a change note.

### Keys

All notes derive from one recovery phrase. One key under that phrase signs a message for each note. The signatures determine the note secrets. That key signs no transactions. A private account can have a phrase of its own, apart from the wallet's. Losing the phrase loses the funds.

### App

Ambire is an open-source wallet extension for Chromium browsers. The Chrome Web Store build updates itself, and each GitHub release ships the same build as a zip, from [public source](https://github.com/AmbireTech/extension/tree/204a05b33c6ad8fe08c3947fd5533874e9b5bb0a). Max privacy turns off Ambire's other services and every network but Ethereum. The app syncs every pool from a signed copy on fatlabs' CDN, then from its RPC, Ambire's own by default. Ambire fetches the approved list from 0xbow and sends withdrawals through Fast Relay or Cloaked Relay, whichever quotes less. Accounts do not move between Ambire and v1.privacypools.com, since the two derive notes differently.

### Exits

**Direct withdrawal.** Outside Ambire, you can reconstruct an approved note from your recovery phrase and Ethereum logs. The Entrypoint publishes the list’s IPFS address. If nobody keeps a copy, the onchain root alone cannot prove approval. The ETH pool pays the address that submits the proof. Funding that address for gas from your depositing wallet links the two.

**Ragequit.** The depositing address can take out a note's funds at any time, approved or not, directly from the pool. It reveals which deposit the funds belong to, and for a change note, the withdrawal that left it.

### Compliance

The ASP screens each depositing address before approving its deposit, under 0xbow's own due diligence. It may ask for a Proof of Association, which 0xbow's [separate app](https://tornado.0xbow.io) creates for Tornado Cash withdrawals. Every withdrawal must prove against the ASP's latest [approved list](#privacy-approved-list), so a later list can revoke an earlier approval. A deposit without approval can leave only by ragequit.

### Fees

Deposits pay a vetting fee, which the Entrypoint owner can withdraw. Relayers set their own fee per withdrawal, within a cap per asset:
{{feeSummary}}

Direct withdrawals pay no relayer fee.

### Anonymity set

You choose how much to withdraw. A 1 ETH withdrawal could come from a 3 ETH deposit, even if you already withdrew 2 ETH from it. Two 0.5 ETH deposits cannot fund it together. The pool publishes each withdrawal amount, including the relayer’s fee. It hides how much remains from each deposit. Counting approved deposits large enough to cover a withdrawal gives an upper bound on possible sources.
