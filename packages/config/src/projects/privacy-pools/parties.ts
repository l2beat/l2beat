import { defineParties, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

// The ambire-common submodule of Ambire 7.2.2 (tag v7.2.2 at 204a05b), whose
// release zip a rebuild matches.
const AMBIRE_COMMON =
  'https://github.com/AmbireTech/ambire-common/blob/0cb1b753775b312c6e670ef5ffbf719725c17f85/'
// @kohaku-eth/privacy-pools 0.1.0-alpha.41, the SDK Ambire 7.2.2 bundles.
const KOHAKU =
  'https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/'
// v1.2.1, the circuits behind the verified verifiers.
const CIRCUITS =
  'https://github.com/0xbow-io/privacy-pools-core/blob/a80836a47451e662f127af17e11430ffa976c234/packages/circuits/circuits/'

export function privacyPoolsParties(multisig: string) {
  return defineParties({
    scope:
      'Deposit ETH on Ethereum and withdraw to a fresh address after approval. A public ragequit returns funds to the depositor.',
    public: {
      see: {
        sentiment: 'good',
        text: 'A withdrawal can come from approved deposits with enough value left to cover it.',
        sources: [
          { section: 'privacy-approved-list' },
          { contract: 'PrivacyPoolsEntrypoint' },
          { title: 'Withdrawal circuit', url: CIRCUITS + 'withdraw.circom' },
          {
            contract: 'PrivacyPoolsEntrypoint',
            title: 'relay: anyone can relay, the fee comes from the withdrawal',
          },
          {
            title:
              'Blockchain Privacy and Regulatory Compliance (design paper)',
            url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4563364',
          },
          {
            title: 'Tutela (arXiv:2201.06811)',
            url: 'https://arxiv.org/abs/2201.06811',
          },
        ],
      },
    },
    app: {
      see: {
        sentiment: 'good',
        text: 'Installing the verified Ambire release unpacked in both profiles prevents automatic updates. A store update could read your private phrase.',
        sources: [
          {
            title: 'Ambire release archive and checksums',
            url: 'https://github.com/AmbireTech/extension/releases/tag/v7.2.2',
          },
        ],
      },
      take: {
        sentiment: 'good',
        text: 'The code that derives and spends your notes stays fixed until you install another release.',
        sources: [
          {
            title: 'Private account signing key',
            url: AMBIRE_COMMON + 'src/consts/privacyPools.ts#L22-L37',
          },
        ],
      },
    },
    servers: {
      see: {
        sentiment: 'good',
        text: 'After approval, a separate profile scans the whole pool without naming your deposit. By default, Ambire’s RPC sees your depositing account and recipient together.',
        sources: [
          {
            title:
              'Max privacy turns off every other service and every network but Ethereum',
            url: AMBIRE_COMMON + 'src/controllers/main/main.ts#L3032-L3046',
          },
          {
            title:
              "Pools read whole from fatlabs' signed copy, then from the RPC",
            url: AMBIRE_COMMON + 'src/libs/privacyPools/dataService.ts#L45-L74',
          },
          {
            title: 'Depositor checks ask about all new depositors at once',
            url:
              AMBIRE_COMMON +
              'src/controllers/privacyPools/privacyPools.ts#L397-L432',
          },
          {
            title:
              'Every listed relayer gets recipient and amount with a quote',
            url: KOHAKU + 'state/thunks/quoteThunk.ts#L124-L135',
          },
        ],
      },
      stop: {
        sentiment: 'UnderReview',
        text: 'Ambire tries two relayers. You can submit a proof directly with an unlinked gas wallet. Independent recovery of the latest approved list remains unverified.',
        sources: [
          {
            title: 'Ambire lists two relayers',
            url: AMBIRE_COMMON + 'src/consts/privacyPools.ts#L77-L80',
          },
          {
            title:
              'Every listed relayer is asked, and one that fails is dropped',
            url: KOHAKU + 'state/thunks/quoteThunk.ts#L124-L191',
          },
          {
            title: 'Notes derive from a signature by the phrase’s key',
            url: KOHAKU + 'account/signature-keys.ts#L128-L147',
          },
          {
            title: 'Pool history from the RPC if the snapshot fails',
            url: AMBIRE_COMMON + 'src/libs/privacyPools/dataService.ts#L45-L94',
          },
          {
            contract: 'PrivacyPoolsEntrypoint',
            title:
              'updateRoot publishes the IPFS reference of each approved list',
          },
          {
            title: 'Local withdrawal proof',
            url: KOHAKU + 'state/thunks/withdrawThunk.ts#L42-L122',
          },
          {
            contract: 'PrivacyPoolETH',
            title: 'Direct withdrawal with a proof bound to the caller',
          },
        ],
      },
      take: {
        sentiment: 'good',
        text: 'The withdrawal proof binds the recipient and fee. Relayers cannot change them.',
        sources: [
          {
            title: 'Checks on the relayed withdrawal',
            url: AMBIRE_COMMON + 'src/libs/privacyPools/relayedWithdrawal.ts',
          },
        ],
      },
    },
    keyholders: {
      see: {
        sentiment: 'bad',
        text: 'The ASP postman can link the next withdrawal to a deposit by approving only that deposit. Ambire checks that the list matches the published root. It does not count real deposits.',
        sources: [
          {
            contract: 'PrivacyPoolsEntrypoint',
            title: 'updateRoot: the postman sets a new root with no delay',
          },
          {
            title: 'Checks on the published list',
            url: KOHAKU + 'state/thunks/syncAspThunk.ts#L22-L57',
          },
        ],
      },
      stop: {
        sentiment: 'bad',
        text: 'Private withdrawals require your deposit on the ASP’s latest list. If the ASP removes it or stops adding deposits, affected users can still ragequit publicly.',
        sources: [
          {
            contract: 'PrivacyPoolETH',
            title: 'validWithdrawal: only the latest ASP root is accepted',
          },
        ],
      },
      take: {
        sentiment: 'warning',
        text: `The ${multisig} multisig can upgrade the Entrypoint immediately and divert new deposits or relayed withdrawals. Ragequit bypasses it.`,
        sources: [
          {
            contract: 'PrivacyPoolETH',
            title: 'ragequit: only the depositing address, in public',
          },
        ],
      },
    },
    codebreaker: {
      see: {
        sentiment: 'good',
        text: 'The chain records hashes. The key that derives the note secrets signs no transaction, so a curve break reveals no link.',
        sources: [
          { title: 'Commitment circuit', url: CIRCUITS + 'commitment.circom' },
          {
            title: 'Dedicated signing key',
            url: AMBIRE_COMMON + 'src/consts/privacyPools.ts#L22-L37',
          },
        ],
      },
      take: setupPower(
        TRUSTED_SETUPS.PrivacyPools,
        'A compromised phase of the Groth16 setup could let someone forge withdrawal proofs.',
      ),
    },
  })
}

export const privacyPoolsAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: 'Check the [Ambire release zip](https://github.com/AmbireTech/extension/releases/tag/v7.2.2) against the listed hash. Extract it and load it unpacked before creating your private account.',
  },
  {
    name: 'Deposit',
    text: `Give the private account its own recovery phrase. Deposit from your usual account. ${A.largestPool}`,
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Separate',
    text: `Wait for approval before loading the same verified extension unpacked in a new browser profile. ${A.ipHidingRoute('Ambire')} Turn on max privacy and import only the private account’s phrase.`,
    outside: true,
  },
  {
    name: 'Withdraw',
    text: `${A.relayer('relayer')} ${A.commonAmounts} ${A.freshAddress}`,
  },
  {
    name: 'Ragequit',
    text: 'Ragequit only deposits you never withdrew from, since ragequitting a change note reveals the withdrawal that left it.',
  },
]
