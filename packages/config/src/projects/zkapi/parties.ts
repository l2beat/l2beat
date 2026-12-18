import { defineParties, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep, TrustedSetup } from '../../types'

const SRC =
  'https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/'
const OA_CHAT =
  'https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/'

export function zkapiParties(
  setup: TrustedSetup,
  v: { challengePeriod: string; noteTtl: string },
) {
  return defineParties({
    scope:
      'Fund a note on Ethereum, query the default model through Open Anonymity chat and recover the unused balance.',
    public: {
      see: {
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
      see: {
        sentiment: 'bad',
        text: 'Open Anonymity can change the hosted chat app at any visit to link your requests to your deposit.',
        sources: [
          {
            title: 'Hosted app loads Fathom Analytics',
            checked: '2026-11-11',
            url: 'https://chat.openanonymity.ai',
          },
        ],
      },
      take: {
        sentiment: 'bad',
        text: 'The page can read the note secret and funding key from browser storage and spend your funds.',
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
      see: {
        sentiment: 'bad',
        text: 'The operator sees the price tier. On 16 December 2026 at most 31 notes could cover any request. Earlier notes had expired.',
        sources: [
          {
            contract: 'ZkApiVault',
            title:
              'Deposit events through Ethereum block 26,306,058 (105 deposits by 30 October)',
          },
          {
            title: '16 December snapshot (136 deposits, 30-day expiry)',
            url: 'https://github.com/l2beat/l2beat/blob/83a6c60b4c865197aca0fac4ed4476e9d955498e/packages/config/src/projects/zkapi/discovered.json#L37-L38',
          },
          {
            title: 'Authorization is an HTTP request to the operator',
            url: `${SRC}docs/api-spec.md`,
          },
          {
            title: 'App relay on by default, direct fallback',
            url: `${OA_CHAT}chat/services/networkProxy.js#L7-L10`,
          },
          {
            title: 'Balance commitment re-blinded for every request',
            url: `${SRC}docs/note-bound-commitments.md`,
          },
          {
            title: "OA Chat sets the budget tier from the model's price",
            url: `${OA_CHAT}chat/zkapi/services/zkapiModelBudget.mjs#L6-L14`,
          },
          {
            title: 'Provider sees inference content',
            url: `${SRC}zkapi-clientd/docs/PRIVACY.md`,
          },
        ],
      },
      stop: {
        sentiment: 'bad',
        text: 'Open Anonymity can refuse to issue an API key, cutting off access to the models.',
        sources: [{ title: 'API key issuance', url: SRC + 'docs/api-spec.md' }],
      },
      take: {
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
      see: {
        sentiment: 'good',
        text: 'Contract permissions give no access to note secrets.',
        sources: [{ contract: 'ZkApiVault' }],
      },
      stop: {
        sentiment: 'bad',
        text: 'The owner can pause deposits and new escape requests immediately. You can still finalize an unchallenged pending request.',
        sources: [
          {
            contract: 'ZkApiVault',
            title: 'initiateEscapeWithdrawal and finalizeEscapeWithdrawal',
          },
        ],
      },
      take: {
        sentiment: 'bad',
        text: `The owner can block new escapes until active notes expire after about ${v.noteTtl}. It can then direct the balance to its treasury. The operator has ${v.challengePeriod} to cancel a pending escape with a matching request proof. It can then withhold the next signed balance.`,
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
      see: {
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
      take: setupPower(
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
