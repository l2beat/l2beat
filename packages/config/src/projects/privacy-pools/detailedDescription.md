You deposit ETH or ERC-20 tokens and withdraw to a fresh address, all at once or in parts. The withdrawal hides which deposit paid for it. Depositors, recipients, amounts and timing stay public.

0xbow is the association set provider (ASP). It keeps a list of deposits that can leave privately, the approved list. It can leave a deposit out or remove it later. A {{multisigStats}} multisig can at once replace the Entrypoint, the contract that deposits and relayed withdrawals pass through. The pools themselves cannot change. They pay any deposit back to its depositing address in public (ragequit).

### Flow

1. **Deposit**: You send funds through the Entrypoint, which keeps a vetting fee for some assets. It adds a hash of your note, the private record of the deposit, to the asset's pool. Your address and the amount are public.
2. **Approval**: 0xbow adds the deposit to the approved list, within 7 days by its [estimate](https://github.com/0xbow-io/privacy-pools-website/blob/96b938a954dc555e23ead3b82b505af5db095973/src/config/constants.ts#L26-L27). The list's root goes onchain and the list itself to IPFS.
3. **Withdraw**: The app proves that you own an approved, unspent deposit without revealing which. A relayer submits the proof and pays the gas for a fee from the withdrawal. The rest stays in a change note.

### Keys

Your recovery phrase restores all your notes. A private account can have a phrase of its own, apart from the wallet's. Losing the phrase loses the funds.

### App

Ambire is an [open-source](https://github.com/AmbireTech/extension/tree/0dad3307d6e839bb04964b501e773e55bf723f4e) wallet extension for Chromium browsers. It handles [only ETH, USDC and USDT](https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/src/consts/privacyPools.ts#L99-L178). The Chrome Web Store build updates itself. Each GitHub release holds the same build as a zip.

The setting Max privacy turns off Ambire's other services and every network but Ethereum. The app syncs every pool from a signed copy on the CDN of fatlabs, a third party, then from its RPC. It loads the approved list from 0xbow. Withdrawals go through Fast Relay or Cloaked Relay, whichever quotes less.

### Deposits from the website

Ambire cannot open deposits made on v1.privacypools.com. Withdraw them there in Tor Browser with your recovery phrase and no wallet connected. 0xbow can read the phrase at each visit. The command line tool [moneysurfer](https://github.com/microprivacy/moneysurfer/tree/v0.2.10) opens deposits made since 19 March 2026 without that page.

### Other withdrawal routes

If the relayers refuse, turn ["ERC-4337 smart account features"](https://github.com/AmbireTech/extension/blob/0dad3307d6e839bb04964b501e773e55bf723f4e/src/web/modules/privacy-pools/components/PrivacyPoolsBroadcasterBottomSheet/PrivacyPoolsBroadcasterBottomSheet.tsx#L206-L214) back on under Settings > Privacy. Then choose "Kohaku" in the Send settings. The company Pimlico then submits the withdrawal, which carries [a mark onchain](https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/src/consts/privacyPools.ts#L82-L93) that fewer withdrawals share.

A **direct withdrawal** needs no relayer. You can rebuild an approved note from your recovery phrase and Ethereum logs. The proof also needs the approved list, whose IPFS address the Entrypoint publishes. The ETH pool pays the address that submits the proof. Gas for that address must not come from your depositing wallet. Ambire does not offer this route.

### Ragequit

With a ragequit, the depositing address can take out a note's funds at any time, approved or not, directly from the pool. It also needs the recovery phrase and reveals which deposit the funds belong to.

### Fees

Some pools charge a vetting fee on deposits, which the multisig can withdraw. Relayers set their own fee per withdrawal, within a cap per asset:
{{feeSummary}}

### Anonymity set

A withdrawal spends one deposit or its change. A 1 ETH withdrawal could come from a 3 ETH deposit that already paid out 2 ETH. Two deposits of 0.5 ETH cannot fund it together. The pool publishes the amount of each withdrawal including the relayer's fee. It hides how much remains of each deposit. The number of approved deposits that are large enough is an upper bound for the set.
