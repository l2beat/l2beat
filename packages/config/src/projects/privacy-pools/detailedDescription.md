You deposit ETH or ERC-20 tokens and withdraw to a fresh address, all at once or in parts. The withdrawal hides which deposit paid for it. Depositors, recipients, amounts and timing stay public.

0xbow keeps a list of deposits that can leave privately, the approval list (ASP). It can leave a deposit out or remove it later. The {{multisigStats}} multisig can upgrade the Entrypoint without delay. The pools themselves cannot change. They pay any deposit back to its depositing address in public, which is called ragequit.

### Flow

1. **Deposit.** You send funds through the Entrypoint, which keeps the vetting fee and adds a commitment to the asset's pool. Your address and the amount are public.
2. **Approval.** 0xbow adds the deposit to the approval list, usually within hours. The list's root goes onchain and the list itself to IPFS.
3. **Withdraw.** The app proves that you own an approved, unspent deposit without revealing which. A relayer submits the proof and pays the gas for a fee from the withdrawal. The rest stays in a change note.

### Keys

All notes derive from one recovery phrase. One key under that phrase signs a message for each note, and the signatures determine the note secrets. A private account can have a phrase of its own, apart from the wallet's. Losing the phrase loses the funds.

### App

Ambire is an open-source wallet extension for Chromium browsers. The Chrome Web Store build updates itself. Each GitHub release ships the same build as a zip, from [public source](https://github.com/AmbireTech/extension/tree/4eb37040e8a275d508bf5b5413539fa5d6f508a7).

Max privacy turns off Ambire's other services and every network but Ethereum. The app syncs every pool from a signed copy on fatlabs' CDN, then from its RPC. It loads the approval list from 0xbow. Withdrawals go through Fast Relay or Cloaked Relay, whichever quotes less.

Accounts do not move between Ambire and v1.privacypools.com, because the two derive notes differently.

### Exits

**Direct withdrawal.** You can rebuild an approved note from your recovery phrase and Ethereum logs. The proof also needs the approval list, whose IPFS address the Entrypoint publishes. The ETH pool pays the address that submits the proof. Gas for that address must not come from your depositing wallet.

**Ragequit.** The depositing address can take out a note's funds at any time, approved or not, directly from the pool. This reveals which deposit the funds belong to. For a change note it also reveals the withdrawal that left it.

### Fees

Deposits pay a vetting fee, which the Entrypoint owner can withdraw. Relayers set their own fee per withdrawal, within a cap per asset:
{{feeSummary}}

Direct withdrawals pay no relayer fee.

### Anonymity set

A withdrawal spends one deposit or its change. A 1 ETH withdrawal could come from a 3 ETH deposit that already paid out 2 ETH. Two deposits of 0.5 ETH cannot fund it together. The pool publishes the amount of each withdrawal including the relayer's fee. It hides how much remains of each deposit. The number of approved deposits that are large enough is an upper bound for the set.
