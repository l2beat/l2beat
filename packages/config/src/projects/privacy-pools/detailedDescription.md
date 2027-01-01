You withdraw a deposit of ETH or ERC-20 tokens to a fresh address, all at once or in parts. The withdrawal hides which deposit paid for it. New deposits ended on 31 December 2026.

0xbow is the association set provider (ASP). It keeps a list of deposits that can leave privately, the approved list. It can remove a deposit at any time. A {{multisigStats}} multisig can at once replace the Entrypoint, the contract that relayed withdrawals pass through. The pools themselves cannot change. They pay any deposit back to its depositing address in public (ragequit).

### Closing

0xbow cannot replace the insecure curve BN254 in immutable pools. It [asks every user](https://0xbow.io/blog/pqai-update-privacy-pools-v1-deposits-frozen-v2-migration-live) to withdraw or to move to [Privacy Pools v2](/privacy/projects/privacy-pools-v2), which uses the same curve.

Without new deposits your crowd shrinks when others take a deposit back in public or 0xbow drops one from its list. Common amounts on different days protect your privacy better than one large withdrawal. Each day of waiting leaves the rest of your funds exposed to a break of BN254.

### Move to v2

On Ethereum the v2 app moves ETH, USDC and USDT. [One transaction](https://etherscan.io/tx/0x72571f886840ceb94ed8f6e53192e6c18c9edddb3b42487858418035c40d6abf#eventlog) withdraws from v1 and deposits into v2. Everyone sees the amount and that the new v2 deposit came from v1. An amount that [few v1 deposits share](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/v1-move/common-amount.ts#L6) can reveal yours. With ["Send from my wallet"](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/components/move-from-v1.tsx#L537) that wallet becomes public too. The v2 release bundle finds v1 deposits on Ethereum only with [an RPC endpoint that serves old logs](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/v1-move/public-feed.ts#L100-L124).

### How it worked

1. **Deposit**: You sent funds through the Entrypoint. It added a hash of your note, the private record of the deposit, to the asset's pool. Your address and the amount are public.
2. **Approval**: 0xbow added the deposit to the approved list, within 7 days by its [estimate](https://github.com/0xbow-io/privacy-pools-website/blob/4ffb99bf822142c1b49d99eb992e87294ba6fa06/src/config/constants.ts#L26-L27). The list's root goes onchain and the list itself to IPFS.
3. **Withdraw**: The app proves that you own an approved, unspent deposit without revealing which. A relayer submits the proof and pays the gas for a fee from the withdrawal. The rest stays in a change note.

### Keys

Your recovery phrase restores all your notes. In Ambire a private account can have a phrase of its own. The website can derive the phrase from [a wallet signature](https://github.com/0xbow-io/privacy-pools-website/blob/4ffb99bf822142c1b49d99eb992e87294ba6fa06/src/utils/walletSeed.ts#L35-L78). Losing the phrase loses the funds.

### App

Ambire is an [open-source](https://github.com/AmbireTech/extension/tree/0dad3307d6e839bb04964b501e773e55bf723f4e) wallet extension for Chromium browsers. It handles [only ETH, USDC and USDT](https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/src/consts/privacyPools.ts#L99-L178). The Chrome Web Store build updates itself. Each GitHub release holds the same build as a zip.

The setting Max privacy turns off Ambire's other services and every network but Ethereum. The app syncs every pool from a signed copy on the CDN of fatlabs, a third party, then from its RPC. It loads the approved list from 0xbow. Withdrawals go through Fast Relay or Cloaked Relay, whichever quotes less.

### Deposits from the website

Most ETH deposits are older than Ambire's support, which began on 1 December 2026. If you deposited on v1.privacypools.com, 0xbow can change that page and read your recovery phrase at each visit. [Our script](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools/verificationSteps-recovery.md#withdraw-with-your-phrase) opens ETH deposits on Ethereum with your recovery phrase, without the page. The command line tool [moneysurfer](https://github.com/microprivacy/moneysurfer/tree/v0.2.11) also names tokens, Optimism and Arbitrum, for deposits since [19 March 2026](https://github.com/0xbow-io/privacy-pools-website/blob/4ffb99bf822142c1b49d99eb992e87294ba6fa06/CHANGELOG.md?plain=1#L207-L227). We did not test it.

### Exits

If the relayers refuse, turn ["ERC-4337 smart account features"](https://github.com/AmbireTech/extension/blob/0dad3307d6e839bb04964b501e773e55bf723f4e/src/web/modules/privacy-pools/components/PrivacyPoolsBroadcasterBottomSheet/PrivacyPoolsBroadcasterBottomSheet.tsx#L206-L214) back on under Settings > Privacy. Then open the gear in Send and choose "Kohaku" under "Send through". The company Pimlico then submits the withdrawal, which carries [a mark onchain](https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/src/consts/privacyPools.ts#L82-L93) that fewer withdrawals share.

A **direct withdrawal** needs no relayer. For ETH on Ethereum [our script](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools/verificationSteps-recovery.md#withdraw-with-your-phrase) makes it from your recovery phrase, an Ethereum node and the approved list. The Entrypoint publishes the list's IPFS address. The pool pays the address that submits the proof. Gas for that address must not come from your depositing wallet. Ambire does not offer this route.

### Ragequit

With a ragequit, the depositing address can take out a note's funds at any time, approved or not, directly from the pool. It also needs the recovery phrase and reveals which deposit the funds belong to.

### Fees

Relayers set their own fee per withdrawal. The Entrypoint caps it per asset:
{{feeSummary}}

### Anonymity set

A withdrawal spends one deposit or its change. A 1 ETH withdrawal could come from a 3 ETH deposit that already paid out 2 ETH. Two deposits of 0.5 ETH cannot fund it together. The pool publishes the amount of each withdrawal including the relayer's fee. It hides how much remains of each deposit. The number of approved deposits that are large enough is an upper bound for the set.
