import { defineParties, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep, TrustedSetup } from '../../types'

const SRC =
  'https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/'
const OA_CHAT =
  'https://github.com/OpenAnonymity/oa-chat/blob/601fa9a57717b412633f15a11510586fece9a567/'

export function zkapiParties(setup: TrustedSetup) {
  return defineParties({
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
        text: 'The served code reads the note secret and the funding key from browser storage.',
      },
    },
    servers: {
      see: {
        sentiment: 'bad',
        text: "The operator ties a request to its deposit, since few active notes cover the default model's tier.",
        sources: [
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
        sentiment: 'warning',
        text: 'Open Anonymity can refuse to issue an API key, cutting off access to the models.',
      },
      take: {
        sentiment: 'good',
        text: 'The app signs only the one vault call each button authorizes.',
      },
    },
    keyholders: {
      see: {
        sentiment: 'good',
        text: 'No contract role reads a note.',
      },
      stop: {
        sentiment: 'warning',
        text: 'The owner can pause deposits and new escapes immediately. The pause does not stop pending escapes.',
      },
      take: {
        sentiment: 'bad',
        text: 'The owner can block new escapes until deposits expire to its treasury. You need your latest signed balance to escape. The operator can cancel with a request proof for that balance and withhold the next signature.',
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
