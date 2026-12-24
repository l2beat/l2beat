import { defineParties, getForgingCost, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

// The ambire-common submodule of Ambire 7.2.3 (tag v7.2.3 at 4eb3704), whose
// release zip a rebuild matches.
const AMBIRE =
  'https://github.com/AmbireTech/extension/blob/4eb37040e8a275d508bf5b5413539fa5d6f508a7/'
const AMBIRE_COMMON =
  'https://github.com/AmbireTech/ambire-common/blob/b6449e735fd48165674ea1f810e3cb930e308cae/'
// @kohaku-eth/privacy-pools 0.1.0-alpha.41, the SDK Ambire 7.2.3 bundles.
const KOHAKU =
  'https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/'
// v1.2.1, the circuits behind the verified verifiers.
const CIRCUITS =
  'https://github.com/0xbow-io/privacy-pools-core/blob/a80836a47451e662f127af17e11430ffa976c234/packages/circuits/circuits/'

const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools/'

const RELEASE = {
  title: 'Ambire release archive and checksums',
  url: 'https://github.com/AmbireTech/extension/releases/tag/v7.2.3',
  checked: '2026-12-21',
} as const

export function privacyPoolsParties(multisig: string) {
  return defineParties({
    scope:
      'Deposit ETH on Ethereum in the Ambire extension. After approval withdraw 0.1 ETH to a fresh address through a relayer.',
    public: {
      privacy: {
        sentiment: 'good',
        text: 'About 1,440 addresses with an approved deposit could have made the same 0.1 ETH withdrawal. At 1 ETH about 460 remain.',
        sources: [
          {
            title: 'Depositors by amount to block 26,696,515',
            checked: '2026-12-24',
            url: VERIFICATION + 'verificationSteps-anonymity.md',
          },
          { section: 'privacy-approved-list' },
          { title: 'Withdrawal circuit', url: CIRCUITS + 'withdraw.circom' },
        ],
      },
    },
    app: {
      who: 'Ambire, which publishes the extension',
      privacy: {
        sentiment: 'good',
        text: 'You run a fixed release that matches its public source. The store version updates itself and could then read your notes.',
        sources: [
          RELEASE,
          { section: 'reference-app', title: 'Release hash and rebuild' },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'You run a fixed release that matches its public source. It holds the recovery phrase that spends your notes.',
        sources: [
          RELEASE,
          {
            title: 'The key behind the note secrets',
            url: AMBIRE_COMMON + 'src/consts/privacyPools.ts#L22-L37',
          },
        ],
      },
    },
    servers: {
      who: "Ambire's RPC, 0xbow's list feed, Fast Relay and Cloaked Relay",
      privacy: {
        sentiment: 'warning',
        text: 'By default Ambire’s RPC sees your depositing account and your recipient. Keeping them apart takes a second browser profile and an IP-hiding route for the whole computer.',
        improvement: {
          to: 'good',
          text: 'Send the requests of each private account through its own Tor or Nym route inside Ambire. Look up all approved depositors at once.',
        },
        sources: [
          {
            title: 'The RPC looks up the recipient as you type it',
            url:
              AMBIRE +
              'src/common/hooks/useReverseLookup/useReverseLookup.tsx#L33-L57',
          },
          {
            title: 'Every relayer gets recipient and amount with a quote',
            url: KOHAKU + 'state/thunks/quoteThunk.ts#L124-L135',
          },
          {
            title: 'Pools are read whole, without naming your deposit',
            url: AMBIRE_COMMON + 'src/libs/privacyPools/dataService.ts#L45-L74',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: 'A private withdrawal needs the latest approval list (ASP). Only 0xbow can supply it, since Ethereum shows only its root.',
        improvement: {
          to: 'warning',
          text: 'Publish every change to the approval list on Ethereum.',
        },
        sources: [
          {
            title: 'Only 0xbow hosts the approval list',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools/verificationSteps-recovery.md#who-keeps-the-approval-list',
            checked: '2026-12-24',
          },
          {
            title: 'Withdrawal without a relayer',
            url: 'https://github.com/l2beat/l2beat/blob/a2914390526811ce8d539d66bf07702ab260fc91/packages/config/src/projects/privacy-pools/verificationSteps-recovery.md',
            checked: '2026-12-18',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'Your proof fixes recipient, amount and fee.',
        sources: [
          {
            title: 'Checks on the relayed withdrawal',
            url: AMBIRE_COMMON + 'src/libs/privacyPools/relayedWithdrawal.ts',
          },
          {
            contract: 'PrivacyPoolETH',
            title: 'The proof is bound to the withdrawal data',
          },
        ],
      },
    },
    keyholders: {
      who: `One key of 0xbow and the ${multisig} Privacy Pools multisig`,
      privacy: {
        sentiment: 'bad',
        text: '0xbow can publish an approval list (ASP) that holds only your deposit. Your next withdrawal then points to it. Ambire checks the list against the chain and does not count its depositors.',
        improvement: {
          to: 'good',
          text: 'Let Ambire refuse any approval list with fewer than 1,000 depositors of at least 0.1 ETH.',
        },
        sources: [
          {
            contract: 'PrivacyPoolsEntrypoint',
            title: 'updateRoot: a new list applies at once',
          },
          {
            title: 'What Ambire checks on the list',
            url: KOHAKU + 'state/thunks/syncAspThunk.ts#L22-L57',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: '0xbow can drop your deposit from the approval list or never add it. You can then only take it back publicly to the depositing address (ragequit).',
        improvement: {
          to: 'warning',
          text: `Let anyone post an approval list that withdrawals accept. Delay every change by the ${multisig} multisig by 7 days.`,
        },
        sources: [
          {
            contract: 'PrivacyPoolETH',
            title: 'validWithdrawal accepts only the latest list',
          },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: `The ${multisig} multisig can replace the Entrypoint at once and keep a deposit or relayed withdrawal on its way through. It cannot touch funds that sit in a pool.`,
        improvement: {
          to: 'good',
          text: `Delay every change by the ${multisig} multisig by 30 days.`,
        },
        sources: [
          {
            contract: 'PrivacyPoolsEntrypoint',
            title: 'Deposits and relayed withdrawals pass through it',
          },
          {
            contract: 'PrivacyPoolETH',
            title: 'ragequit pays the depositor without the Entrypoint',
          },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'good',
        text: 'Notes are hashes onchain, which a break of elliptic curves does not open. The key behind the note secrets signs no transaction.',
        sources: [
          { title: 'Commitment circuit', url: CIRCUITS + 'commitment.circom' },
          {
            title: 'The key behind the note secrets',
            url: AMBIRE_COMMON + 'src/consts/privacyPools.ts#L22-L37',
          },
        ],
      },
      safety: setupPower(
        TRUSTED_SETUPS.PrivacyPools,
        getForgingCost(TRUSTED_SETUPS.PrivacyPools, 'withdrawals'),
        { immutable: true },
      ),
    },
  })
}

export const privacyPoolsAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: 'Check the [Ambire release zip](https://github.com/AmbireTech/extension/releases/tag/v7.2.3) against the hash under [Reference app](#reference-app). Extract it and load it unpacked in your browser.',
  },
  {
    name: 'Deposit',
    text: `Create a private account with its own recovery phrase. Deposit into it from your usual account. ${A.largestPool}`,
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Separate',
    text: `Once your deposit is approved, load the same extension in a new browser profile. ${A.ipHidingRoute('Ambire')} Turn on max privacy and import only the private account’s phrase.`,
    outside: true,
  },
  {
    name: 'Withdraw',
    text: `Withdraw a common amount such as 0.1 ETH through a relayer. ${A.freshAddress}`,
  },
  {
    name: 'Ragequit',
    text: 'Ragequit only deposits you never withdrew from. For a change note it reveals the withdrawal that left it.',
  },
]
