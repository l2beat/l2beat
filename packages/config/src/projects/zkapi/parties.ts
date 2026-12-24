import { defineParties, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep, TrustedSetup } from '../../types'

const SRC =
  'https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/'
const OA_CHAT =
  'https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/'

const SELF_RECOVERY = {
  to: 'warning',
  text: 'Renounce ownership of the vault. In the next vault, let a challenged escape pay the last signed balance minus the disputed request.',
} as const
const RELEASE = {
  to: 'good',
  text: 'Publish the source and a release that users can rebuild and load by its hash.',
} as const

export function zkapiParties(setup: TrustedSetup, v: { noteTtl: string }) {
  return defineParties({
    scope:
      'Deposit ETH, query the default model through Open Anonymity chat and withdraw the unused balance.',
    public: {
      privacy: {
        sentiment: 'good',
        text: 'Your requests stay offchain. A withdrawal shows your deposit and its total spend. A disputed one also shows the time and budget of one request.',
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
      who: 'Open Anonymity, which hosts the chat app',
      privacy: {
        sentiment: 'bad',
        text: 'Open Anonymity can change the page at any visit and link your requests to your deposit.',
        improvement: RELEASE,
        sources: [
          {
            title: 'The hosted app has no public release to compare it with',
            checked: '2026-11-11',
            url: 'https://chat.openanonymity.ai',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: 'The same page can read your deposit secret and funding key from browser storage and take your funds.',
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
      who: 'Open Anonymity, OpenRouter and the model provider',
      privacy: {
        sentiment: 'bad',
        text: 'Only ten active deposits could have paid for a request on 20 December 2026. Open Anonymity sees the time and price tier of each request. The model provider can read your prompts.',
        improvement: {
          to: 'warning',
          text: 'Reach 50 active deposits with enough credit for the same price tier. Round charges so that a withdrawal does not reveal a single request.',
        },
        sources: [
          {
            title: 'Active deposits at Ethereum block 26,670,654',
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
        text: 'If Open Anonymity refuses to issue an API key, you cannot use your credit.',
        improvement: {
          to: 'warning',
          text: 'In the next vault, let anyone issue API keys against the same deposits. Share the list of spent requests between issuers.',
        },
        sources: [{ title: 'API key issuance', url: SRC + 'docs/api-spec.md' }],
      },
      safety: {
        sentiment: 'warning',
        text: 'Open Anonymity can charge the full budget of a request, whatever you used. Your app refuses a larger charge and builds every vault transaction itself.',
        improvement: {
          to: 'good',
          text: 'Let the app compute the cost from the tokens it received. Refuse any higher charge.',
        },
        sources: [
          {
            title: 'The app checks a charge only against the request budget',
            url: `${SRC}protocol/rust/crates/zkapi-browser/src/lib.rs#L360-L366`,
          },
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
      who: "One owner key and Open Anonymity's signing keys",
      privacy: {
        sentiment: 'good',
        text: 'No key in the vault reveals which deposit paid for a request.',
        sources: [{ contract: 'ZkApiVault' }],
      },
      liveness: {
        sentiment: 'bad',
        text: 'The owner, a single key, can pause deposits and new withdrawals without notice. An escape requested before the pause still completes.',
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
        text: `The owner can pause withdrawals until your deposit expires after about ${v.noteTtl}, then send it to the treasury. Open Anonymity can also hold you until then, because a request you sent it cancels your escape.`,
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
        text: 'The chain stores hashes, zero-knowledge proofs and, after a dispute, one masked balance commitment. Breaking elliptic curves opens none of them.',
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
        'One party ran the trusted setup alone. If it kept the secret, it can forge withdrawals and empty the vault.',
        { immutable: true },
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
    text: 'Fund the address the app shows from any wallet. No wallet then connects to the session that sends your requests.',
  },
  {
    name: 'Chat',
    text: 'Leave your name, addresses and other identifying details out of prompts, since the provider can read them.',
  },
]
