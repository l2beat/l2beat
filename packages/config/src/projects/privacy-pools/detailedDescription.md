You withdraw a deposit of ETH or ERC-20 tokens to a fresh address, all at once or in parts. The withdrawal hides which deposit paid for it. New deposits ended on 31 December 2026.

0xbow is the association set provider (ASP). It keeps a list of deposits that can leave privately, the approved list. A {{multisigStats}} multisig can at once replace the Entrypoint, the contract that relayed withdrawals pass through.

### Closing

0xbow [asks every user](https://0xbow.io/blog/pqai-update-privacy-pools-v1-deposits-frozen-v2-migration-live) to withdraw or to move to [Privacy Pools v2](/privacy/projects/privacy-pools-v2), which uses the same curve BN254.

Common amounts on different days protect your privacy better than one large withdrawal. Each day of waiting leaves the rest of your funds exposed to a break of BN254.

### Move to v2

On Ethereum the v2 app moves ETH, USDC and USDT. [One transaction](https://etherscan.io/tx/0x72571f886840ceb94ed8f6e53192e6c18c9edddb3b42487858418035c40d6abf#eventlog) withdraws from v1 and deposits into v2. Everyone sees the amount and that the new v2 deposit came from v1. An amount that [few v1 deposits share](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/v1-move/common-amount.ts#L6) can reveal yours. The v2 release bundle finds v1 deposits on Ethereum only with [an RPC endpoint that serves old logs](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/v1-move/public-feed.ts#L100-L124).

### How it worked

1. **Deposit**: You sent funds through the Entrypoint. It added a hash of your note, the private record of the deposit, to the asset's pool. Your address and the amount are public.
2. **Approval**: 0xbow added the deposit to the approved list, within 7 days by its [estimate](https://github.com/0xbow-io/privacy-pools-website/blob/4ffb99bf822142c1b49d99eb992e87294ba6fa06/src/config/constants.ts#L26-L27). The list's root goes onchain and the list itself to IPFS.
3. **Withdraw**: The app proves that you own an approved, unspent deposit without revealing which. A relayer submits the proof and pays the gas for a fee from the withdrawal. The rest stays in a change note.

### App

Ambire is an [open-source](https://github.com/AmbireTech/extension/tree/0dad3307d6e839bb04964b501e773e55bf723f4e) wallet extension for Chromium browsers. It handles [only ETH, USDC and USDT](https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/src/consts/privacyPools.ts#L99-L178). The setting Max privacy turns off Ambire's other services and every network but Ethereum.

### Recovery

Your recovery phrase restores all your notes. Losing the phrase loses the funds.

If the relayers refuse, turn ["ERC-4337 smart account features"](https://github.com/AmbireTech/extension/blob/0dad3307d6e839bb04964b501e773e55bf723f4e/src/web/modules/privacy-pools/components/PrivacyPoolsBroadcasterBottomSheet/PrivacyPoolsBroadcasterBottomSheet.tsx#L206-L214) back on under Settings > Privacy. Then open the gear in Send and choose "Kohaku" under "Send through". The company Pimlico then submits the withdrawal, which carries [a mark onchain](https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/src/consts/privacyPools.ts#L82-L93) that fewer withdrawals share.

A **direct withdrawal** needs no relayer. For ETH on Ethereum [our script](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools/verificationSteps-recovery.md#withdraw-with-your-phrase) makes it from your recovery phrase, an Ethereum node and the approved list. The pool pays the address that submits the proof. Gas for that address must not come from your depositing wallet. The script also makes the public exit (ragequit) and accepts a saved copy of the latest approved list.

If you deposited on v1.privacypools.com, 0xbow can change that page and read your recovery phrase at each visit. Our script opens ETH deposits on Ethereum without the page. The command line tool [moneysurfer](https://github.com/microprivacy/moneysurfer/tree/v0.2.11) also names tokens, Optimism and Arbitrum, for deposits since [19 March 2026](https://github.com/0xbow-io/privacy-pools-website/blob/4ffb99bf822142c1b49d99eb992e87294ba6fa06/CHANGELOG.md?plain=1#L207-L227). We did not test it.

### Ragequit

With a ragequit, the depositing address can take out a note's funds at any time, approved or not, directly from the pool. It also needs the recovery phrase and reveals which deposit the funds belong to.

### Fees

Relayers set their own fee per withdrawal. The Entrypoint caps it per asset:
{{feeSummary}}

### Anonymity set

A withdrawal spends one deposit or its change. The pool publishes the amount of each withdrawal including the relayer's fee. It hides how much remains of each deposit. The number of approved deposits that are large enough is an upper bound for the set.
