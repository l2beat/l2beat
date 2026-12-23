import { defineParties, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

// The ambire-common submodule of Ambire 7.2.3 (tag v7.2.3 at 4eb3704), whose
// release zip a rebuild matches.
const AMBIRE_COMMON =
  'https://github.com/AmbireTech/ambire-common/blob/b6449e735fd48165674ea1f810e3cb930e308cae/'
// @kohaku-eth/privacy-pools 0.1.0-alpha.41, the SDK Ambire 7.2.3 bundles.
const KOHAKU =
  'https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/'
// v1.2.1, the circuits behind the verified verifiers.
const CIRCUITS =
  'https://github.com/0xbow-io/privacy-pools-core/blob/a80836a47451e662f127af17e11430ffa976c234/packages/circuits/circuits/'

const WITHDRAWAL_SIZES = {
  title: 'ETH withdrawals by amount through Ethereum block 26,670,654',
  url: 'https://github.com/l2beat/l2beat/blob/a2914390526811ce8d539d66bf07702ab260fc91/packages/config/src/projects/privacy-pools/verificationSteps-anonymity.md',
}

export function privacyPoolsParties(multisig: string) {
  return defineParties({
    scope:
      'Deposit ETH on Ethereum. After approval, withdraw 0.1 ETH including the relay fee to a fresh address. A public ragequit returns funds to the depositor.',
    public: {
      privacy: {
        sentiment: 'good',
        text: 'The proof hides which deposit you spent. Over 1,000 addresses made approved deposits large enough to cover 0.1 ETH. Fewer than 1,000 qualified at 1 ETH and fewer than 50 at 20 ETH.',
        sources: [
          WITHDRAWAL_SIZES,
          { section: 'privacy-approved-list' },
          { title: 'Withdrawal circuit', url: CIRCUITS + 'withdraw.circom' },
          {
            contract: 'PrivacyPoolETH',
            title: 'A withdrawal spends one note and creates one change note',
          },
        ],
      },
    },
    app: {
      privacy: {
        sentiment: 'good',
        text: 'Installing the verified Ambire release unpacked in both profiles prevents automatic updates. A store update could read your private phrase.',
        sources: [
          {
            title: 'Ambire release archive and checksums',
            url: 'https://github.com/AmbireTech/extension/releases/tag/v7.2.3',
            checked: '2026-12-21',
          },
        ],
      },
      safety: {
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
      privacy: {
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
      liveness: {
        sentiment: 'warning',
        text: 'If one relayer refuses, Ambire can use the other. If both disappear, you can withdraw directly with custom software and the latest approved list.',
        improvement: {
          to: 'good',
          text: 'Let Ambire submit a withdrawal without a relayer and load the approved list from IPFS.',
        },
        sources: [
          {
            title: 'Ambire lists two relayers',
            url: AMBIRE_COMMON + 'src/consts/privacyPools.ts#L74-L80',
          },
          {
            title: 'The SDK drops failed quotes',
            url: KOHAKU + 'state/thunks/quoteThunk.ts#L124-L191',
          },
          {
            contract: 'PrivacyPoolETH',
            title: 'withdraw pays the caller bound to the proof',
          },
          {
            title: 'Reproduce a direct withdrawal and recovery of change',
            checked: '2026-12-18',
            url: 'https://github.com/l2beat/l2beat/blob/a2914390526811ce8d539d66bf07702ab260fc91/packages/config/src/projects/privacy-pools/verificationSteps-recovery.md',
          },
        ],
      },
      safety: {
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
      privacy: {
        sentiment: 'bad',
        text: 'The ASP postman can link the next withdrawal to a deposit by approving only that deposit. Ambire checks that the list matches the published root. It does not count real deposits.',
        improvement: {
          to: 'good',
          text: 'Let Ambire refuse a list that approves fewer than 1,000 depositors with deposits large enough for the withdrawal.',
        },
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
      liveness: {
        sentiment: 'bad',
        text: 'Private withdrawals require your deposit on the ASP’s latest list. If the ASP removes it or stops adding deposits, affected users can still ragequit publicly.',
        improvement: {
          to: 'warning',
          text: 'Approve deposits automatically after a fixed wait, and announce removals and other Entrypoint changes 7 days ahead.',
        },
        sources: [
          {
            contract: 'PrivacyPoolETH',
            title: 'validWithdrawal: only the latest ASP root is accepted',
          },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: `The ${multisig} multisig can upgrade the Entrypoint immediately and divert new deposits or relayed withdrawals. Ragequit bypasses it.`,
        improvement: {
          to: 'good',
          text: 'Put Entrypoint upgrades behind a 7-day delay.',
        },
        sources: [
          {
            contract: 'PrivacyPoolsEntrypoint',
            title: 'Upgrade authority over deposits and relayed withdrawals',
          },
          { section: 'upgrades-and-governance' },
          {
            contract: 'PrivacyPoolETH',
            title: 'Public exit to the depositing address',
          },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'good',
        text: 'The chain records hashes. The key that derives the note secrets signs no transaction, so a curve break reveals no link.',
        sources: [
          WITHDRAWAL_SIZES,
          { title: 'Commitment circuit', url: CIRCUITS + 'commitment.circom' },
          {
            title: 'Dedicated signing key',
            url: AMBIRE_COMMON + 'src/consts/privacyPools.ts#L22-L37',
          },
        ],
      },
      safety: setupPower(
        TRUSTED_SETUPS.PrivacyPools,
        'A compromised phase of the Groth16 setup could let someone forge withdrawal proofs.',
      ),
    },
  })
}

export const privacyPoolsAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: 'Check the [Ambire release zip](https://github.com/AmbireTech/extension/releases/tag/v7.2.3) against the listed hash. Extract it and load it unpacked before creating your private account.',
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
    text: `${A.relayer('relayer')} Choose a common amount such as 0.1 ETH, counting the relay fee. ${A.freshAddress}`,
  },
  {
    name: 'Ragequit',
    text: 'Ragequit only deposits you never withdrew from, since ragequitting a change note reveals the withdrawal that left it.',
  },
]
