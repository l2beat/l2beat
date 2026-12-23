import { defineParties, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep, TrustedSetup } from '../../types'

const SRC =
  'https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/'
const OA_CHAT =
  'https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/'

const SELF_RECOVERY = {
  to: 'warning',
  text: 'Renounce ownership of the vault. Let a challenged escape pay the last signed balance minus the disputed request.',
} as const
const RELEASE = {
  to: 'good',
  text: "Publish the app's full source and a release that users can rebuild and load by its hash.",
} as const

export function zkapiParties(
  setup: TrustedSetup,
  v: { challengePeriod: string; noteTtl: string },
) {
  return defineParties({
    scope:
      'Fund a note on Ethereum, query the default model through Open Anonymity chat and recover the unused balance.',
    public: {
      privacy: {
        sentiment: 'good',
        text: 'Ordinary requests stay offchain. Challenging an escape links one request to its deposit.',
        sources: [
          { contract: 'ZkApiVault' },
          {
            title: 'Deposit and close events',
            url: `${SRC}protocol/contracts/src/libraries/Events.sol#L6-L10`,
          },
          {
            title:
              'Request circuit keeps note id, balance and state signature private',
            url: `${SRC}protocol/rust/crates/zkapi-proof/src/groth16.rs#L368-L485`,
          },
        ],
      },
    },
    app: {
      privacy: {
        sentiment: 'bad',
        text: 'Open Anonymity can change the hosted chat app at any visit to link your requests to your deposit.',
        improvement: RELEASE,
        sources: [
          {
            title: 'Hosted app loads Fathom Analytics',
            checked: '2026-11-11',
            url: 'https://chat.openanonymity.ai',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: 'The page can read the note secret and funding key from browser storage and spend your funds.',
        improvement: RELEASE,
        sources: [
          {
            title: 'Funding key and note storage',
            url:
              OA_CHAT +
              'chat/zkapi/services/addressFundingProvider.mjs#L720-L960',
          },
          {
            section: 'reference-app',
            title: 'Reference app and build details',
          },
        ],
      },
    },
    servers: {
      privacy: {
        sentiment: 'bad',
        text: 'The operator sees the price tier of each request. On 20 December 2026 only ten notes were active and unexpired. Some may lack enough credit.',
        improvement: {
          to: 'warning',
          text: 'Reach 50 active notes with enough credit for the same price tier.',
        },
        sources: [
          {
            contract: 'ZkApiVault',
            title: 'Note expiry and status',
          },
          {
            title: 'Active notes at Ethereum block 26,670,654',
            url: 'https://github.com/l2beat/l2beat/blob/f97e06fa2764b82919dee81173671b06d8aa2314/packages/config/src/projects/zkapi/verificationSteps-anonymity.md',
          },
          {
            title: 'Authorization is an HTTP request to the operator',
            url: `${SRC}docs/api-spec.md`,
          },
          {
            title: "OA Chat sets the budget tier from the model's price",
            url: `${OA_CHAT}chat/zkapi/services/zkapiModelBudget.mjs#L6-L14`,
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: 'Open Anonymity can refuse to issue an API key, cutting off access to the models.',
        improvement: {
          to: 'warning',
          text: 'Let anyone issue API keys against the same notes.',
        },
        sources: [{ title: 'API key issuance', url: SRC + 'docs/api-spec.md' }],
      },
      safety: {
        sentiment: 'good',
        text: 'The client builds the vault call locally. The API cannot substitute its own transaction.',
        sources: [
          {
            title: 'Vault transaction construction',
            url:
              OA_CHAT +
              'chat/zkapi/services/addressFundingProvider.mjs#L720-L960',
          },
        ],
      },
    },
    keyholders: {
      privacy: {
        sentiment: 'good',
        text: 'Contract permissions give no access to note secrets.',
        sources: [{ contract: 'ZkApiVault' }],
      },
      liveness: {
        sentiment: 'bad',
        text: 'The owner can pause deposits and new escape requests immediately. You can still finalize an unchallenged pending request.',
        improvement: SELF_RECOVERY,
        sources: [
          {
            contract: 'ZkApiVault',
            title: 'initiateEscapeWithdrawal and finalizeEscapeWithdrawal',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `The owner can block new escapes until notes expire after about ${v.noteTtl}, then send the balance to its treasury. The operator has ${v.challengePeriod} to cancel a pending escape with a matching request proof. It can then withhold the next signed balance.`,
        improvement: SELF_RECOVERY,
        sources: [
          {
            contract: 'ZkApiVault',
            title: 'claimExpired, setTreasury and challengeEscapeWithdrawal',
          },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'good',
        text: 'Notes and nullifiers are hashes, and nothing encrypted is onchain.',
        sources: [
          {
            title: 'Note-bound commitments and assumptions',
            url: `${SRC}docs/note-bound-commitments.md`,
          },
          {
            title: 'Each request blinds the balance commitment afresh',
            url: `${SRC}protocol/rust/crates/zkapi-browser/src/lib.rs#L287-L289`,
          },
        ],
      },
      safety: setupPower(
        setup,
        'One party generated the keys. Retaining the setup secrets would let it forge withdrawal proofs.',
      ),
    },
  })
}

export const zkApiAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: A.torBrowser,

    outside: true,
  },
  {
    name: 'Deposit',
    text: 'Fund the address the app shows from any wallet, so no wallet connects to the session that sends your requests.',
  },
  {
    name: 'Chat',
    text: 'Leave your name, addresses and other identifying details out of prompts, since the provider reads them.',
  },
]
