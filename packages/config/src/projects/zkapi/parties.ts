import { curvePower, defineParties } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const SRC =
  'https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/'
const OA_CHAT =
  'https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/'

const SELF_RECOVERY = {
  to: 'warning',
  text: 'Deploy the concession vault from the zkAPI repository, where a disputed escape still pays all but the budget of the last request. Renounce its ownership. Let the app start an escape at any time.',
} as const
const RELEASE = {
  to: 'good',
  text: 'Publish the private layer of the hosted app or drop it. Put each release on IPFS with a build recipe that gives the same hash.',
} as const

export function zkapiParties(v: { noteTtl: string }) {
  return defineParties({
    scope:
      'Deposit ETH, query the default model through OA Chat and withdraw the unused balance.',
    public: {
      privacy: {
        sentiment: 'good',
        text: 'Your requests stay offchain. A withdrawal shows your deposit and its total spend.',
        sources: [
          {
            title: 'All events of the vault',
            url: `${SRC}protocol/contracts/src/libraries/Events.sol#L4-L32`,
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
            section: 'reference-app',
            title: 'Hosted app, served anew at each visit',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: 'A changed page can read your deposit secret and funding key from browser storage and take your funds.',
        improvement: RELEASE,
        sources: [
          {
            title: 'The app stores the funding key in the browser',
            url: `${OA_CHAT}chat/zkapi/services/addressFundingProvider.mjs#L358-L374`,
          },
          {
            title: 'The SDK stores the deposit secret in the browser',
            url: `${SRC}sdk/services/browserWalletRuntime.js#L954-L968`,
          },
        ],
      },
    },
    servers: {
      who: 'Open Anonymity, OpenRouter and the model provider',
      privacy: {
        sentiment: 'bad',
        text: 'Only ten active deposits could have paid for a request on 20 December 2026. Open Anonymity supplies the list of deposits for each proof and can cut it down to one. OpenRouter and the model provider can read your prompts.',
        improvement: {
          to: 'warning',
          text: 'Let the app check the list of deposits against the vault before each request. Reach 50 active deposits with enough credit for the same price tier. Round charges, since the total spend at withdrawal can match known requests.',
        },
        sources: [
          {
            title: 'Active deposits at Ethereum block 26,670,654',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkapi/verificationSteps-anonymity.md',
            checked: '2026-12-20',
          },
          {
            title: "The app loads the list from Open Anonymity's indexer",
            url: `${SRC}sdk/services/browserWalletRuntime.js#L829-L834`,
          },
          {
            title:
              'Requests use the list without checking it against the vault',
            url: `${SRC}sdk/services/browserWalletRuntime.js#L1637`,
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
        sources: [
          {
            title: 'The operator verifies the proof and issues the key',
            url: `${SRC}docs/api-spec.md?plain=1#L12`,
          },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: 'Open Anonymity can charge the full budget of a request, whatever you used. Your app refuses a larger charge and shows how much you have used. It checks every vault transaction against the action you chose.',
        improvement: {
          to: 'good',
          text: 'Let the app compare each charge with the cost OpenRouter reported to it. Refuse any higher charge.',
        },
        sources: [
          {
            title: 'The app checks a charge only against the request budget',
            url: `${SRC}protocol/rust/crates/zkapi-browser/src/lib.rs#L360-L366`,
          },
          {
            title: 'The balance view shows how much you have used',
            url: `${OA_CHAT}chat/zkapi/components/AccountModal.js#L1298`,
          },
          {
            title: 'The app checks each vault call against your chosen action',
            url: `${OA_CHAT}chat/zkapi/services/addressFundingProvider.mjs#L684-L723`,
          },
        ],
      },
    },
    keyholders: {
      who: "One owner key and Open Anonymity's signing keys",
      privacy: {
        sentiment: 'good',
        text: 'The signing keys sign your balance without reading it. If Open Anonymity withholds a signature, the app refuses to exit from an older balance. That blocks you and reveals nothing.',
        sources: [
          {
            title: 'The server signs a hidden balance',
            url: `${SRC}docs/note-bound-commitments.md`,
          },
          {
            title: 'The app starts no exit while a request is open',
            url: `${OA_CHAT}patches/zkapi-browser-sdk-wallet-recovery.mjs#L192-L202`,
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: 'The owner, a single key, can pause deposits and new withdrawals without notice. An escape still completes if it started before the pause.',
        improvement: SELF_RECOVERY,
        sources: [
          {
            contract: 'ZkApiVault',
            title: 'initiateEscapeWithdrawal and finalizeEscapeWithdrawal',
          },
          { section: 'upgrades-and-governance' },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `The owner can pause withdrawals until your deposit expires after about ${v.noteTtl}, then send it to the treasury. Open Anonymity can force the same result by withholding your new balance after a request. Without it an escape fails, because Open Anonymity can dispute one that uses the old balance.`,
        improvement: SELF_RECOVERY,
        sources: [
          {
            contract: 'ZkApiVault',
            title: 'claimExpired, setTreasury and challengeEscapeWithdrawal',
          },
          { section: 'upgrades-and-governance' },
          {
            title: 'The app starts no escape while a request is open',
            url: `${OA_CHAT}patches/zkapi-browser-sdk-wallet-recovery.mjs#L192-L202`,
          },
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
          {
            contract: 'ZkApiVault',
            title: 'A challenge publishes one masked commitment',
          },
        ],
      },
      safety: curvePower(
        'The proofs rest on the BN254 curve, which counts as insecure. Whoever breaks it can forge withdrawals and empty the vault. The one party that ran the trusted setup can too, if it kept the secret.',
        { immutable: true },
      ),
    },
  })
}

export const zkApiAdvice = (v: { noteTtl: string }): PrivacyAdviceStep[] => [
  {
    name: 'Set up',
    text: `${A.ipHidingRoute('a regular browser')} Avoid ${toolLink('torBrowser')} and private windows, which delete your deposit secret when they close.`,

    outside: true,
  },
  {
    name: 'Deposit',
    text: 'Choose "Send to address" and send ETH to the address the app shows, only as much as you will use before the deposit expires. Use a wallet without a public link to you, since few deposits are active.',
  },
  {
    name: 'Chat',
    text: `Start each chat with a harmless message, then read the Activity Timeline in the side panel. Stop if it says "Station not verified" or "Verification not available", since the provider can then log your prompts. Leave your name, addresses and other identifying details out of prompts.`,
  },
  {
    name: 'Check',
    text: `Before you withdraw, choose New Chat, which bills your last chat. If the ETH amount under Balance details has not fallen, chat again and repeat this. Without that bill the withdrawal [carries the number of your last chat](${SRC}protocol/rust/crates/zkapi-browser/src/lib.rs#L416-L418) and ties it to your deposit.`,
  },
  {
    name: 'Withdraw',
    text: `Withdraw before the deposit expires, about ${v.noteTtl} after you made it. After that anyone can send the full deposit to the treasury.`,
  },
]
