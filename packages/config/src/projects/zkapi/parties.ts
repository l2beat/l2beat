import { curvePower, defineParties } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const SRC =
  'https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/'
// The SDK revision OA Chat bundles, before the app's own patches.
const SDK =
  'https://github.com/ethereum/zkapi/blob/3342c95871e8422bb878ad40072687c241a68a5b/sdk/services/browserWalletRuntime.js'
const OA_CHAT =
  'https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/'

const RELEASE = {
  to: 'good',
  text: 'Publish the private layer of the hosted app or drop it. Put each release on IPFS with a build recipe that gives the same hash.',
} as const

export function zkapiParties(v: { noteTtl: string }) {
  return defineParties({
    scope:
      'Deposit ETH on Ethereum, query the default model through OA Chat and withdraw the unused balance.',
    start: { party: 'codebreaker', property: 'safety' },
    public: {
      privacy: {
        sentiment: 'good',
        text: 'Your requests stay offchain. A withdrawal shows your deposit and its total spend, but not which requests it paid for.',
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
        text: 'Open Anonymity can take your funds with a changed page. That page can read your deposit secret and funding key from browser storage.',
        improvement: RELEASE,
        sources: [
          {
            title: 'The app stores the funding key in the browser',
            url: `${OA_CHAT}chat/zkapi/services/addressFundingProvider.mjs#L358-L374`,
          },
          {
            title: 'The SDK stores the deposit secret in the browser',
            url: `${SDK}#L978-L987`,
          },
        ],
      },
    },
    servers: {
      who: 'Open Anonymity, OpenRouter and the model provider',
      privacy: {
        sentiment: 'bad',
        text: 'Open Anonymity supplies the list of deposits for each proof. If it cuts the list to one deposit, a request that succeeds names its payer. At most eight active deposits could have paid on 31 December 2026.',
        improvement: {
          to: 'warning',
          text: 'Let OA Chat check the list of deposits against the vault before each request and accept only one charge per price tier, fixed in ETH. Reach 50 separate depositors per issuer with enough credit for the same tier.',
        },
        sources: [
          {
            title: 'Active deposits at Ethereum block 26,751,900',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkapi/verificationSteps-anonymity.md',
            checked: '2026-12-31',
          },
          {
            title: "The app loads the list from Open Anonymity's indexer",
            url: `${SDK}#L848-L853`,
          },
          {
            title:
              'Requests use the list without checking it against the vault',
            url: `${SDK}#L1661`,
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: 'If Open Anonymity refuses to issue an API key, you cannot use your credit. You can withdraw with our script and your browser data before the deposit expires.',
        improvement: {
          to: 'warning',
          text: 'In the concession vault from the zkAPI repository, let anyone register as an issuer of API keys and let each deposit choose one. Let OA Chat send prompts to any API an issuer names.',
        },
        sources: [
          {
            title: 'The operator verifies the proof and issues the key',
            url: `${SRC}docs/api-spec.md?plain=1#L12`,
          },
          {
            title: 'Withdrawal from the browser data without any server',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkapi/verificationSteps-recovery.md',
            checked: '2026-12-31',
          },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: 'Open Anonymity can charge the full budget of a request, whatever you used. Your app refuses a larger charge and shows how much you have used. It checks every vault transaction against the action you chose.',
        improvement: {
          to: 'good',
          text: 'In the concession vault from the zkAPI repository, let a dispute count only charges your app has signed. Show a fixed price before each request and sign it once the answer arrives.',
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
        text: 'Open Anonymity signs your balance without seeing it. It also sets each charge, and unusual charges could stand out in the total that your withdrawal publishes. If it withholds a signature, the app refuses an exit from the older balance, which would link your last chat to your deposit.',
        sources: [
          {
            title: 'The server signs a hidden balance',
            url: `${SRC}docs/note-bound-commitments.md`,
          },
          {
            title: 'A withdrawal publishes the final balance',
            url: `${SRC}protocol/contracts/src/libraries/Events.sol#L10`,
          },
          {
            title: 'The app starts no exit while a request is open',
            url: `${OA_CHAT}patches/zkapi-browser-sdk-wallet-recovery.mjs#L192-L202`,
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        verdict: 'lock funds',
        text: 'The owner, a single key, can pause deposits and new withdrawals at once. An escape still completes if it started before the pause. Open Anonymity can withhold your new balance after a request and dispute an escape from the old one.',
        improvement: {
          to: 'warning',
          text: 'Deploy the concession vault from the zkAPI repository with one 30-day pause and let anyone issue API keys and sign balances for deposits that choose them. Change the vault so that an escape pays for an unbilled chat without showing its number, and let OA Chat start one at any time.',
        },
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
        text: `The owner can pause withdrawals until your deposit expires after about ${v.noteTtl}, then send it to the treasury. Open Anonymity can force the same result by withholding your new balance after a request.`,
        improvement: {
          to: 'warning',
          text: 'Deploy the concession vault from the zkAPI repository, where a pause stops the expiry clock. Let OA Chat start an escape at any time and warn that it ties an unbilled chat to your deposit.',
        },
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
        text: 'The vault publishes hashes and zero-knowledge proofs. Both stay closed if elliptic curves break. A dispute adds a balance commitment on the Baby Jubjub curve, masked by a fresh random number.',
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
      safety: {
        ...curvePower(
          'The proofs rest on the BN254 curve, which counts as insecure. Whoever breaks it can forge withdrawals and empty the vault. The one party that ran the trusted setup can too, if it kept the secret.',
          { immutable: true },
        ),
        // The concession vault, which other cells ask for, checks BN254 as well.
        improvement: {
          to: 'good',
          text: 'Move OA Chat to the concession vault from the zkAPI repository, once every proof there avoids BN254 or counts only with a second proof that does. The proof without BN254 must need no trusted setup, or one that our [framework for trusted setups](/publications/privacy-methodology#trusted-setup) rates green.',
        },
      },
    },
  })
}

export const zkApiAdvice = (v: { noteTtl: string }): PrivacyAdviceStep[] => [
  {
    name: 'Set up',
    text: `${A.ipHidingRoute('a regular browser')} Avoid ${toolLink('torBrowser')} and private windows, which delete your deposit secret when they close. Keep the site data until you have withdrawn, since it holds the only copy of your deposit secret.`,

    outside: true,
  },
  {
    name: 'Deposit',
    text: 'Choose "Continue with Ethereum wallet", then "Send to address". Send ETH to the address the app shows, only as much as you will use before the deposit expires. Once it has arrived, press Deposit. Use a wallet without a public link to you.',
  },
  {
    name: 'Chat',
    text: `Start each chat with a harmless message, then read the Activity Timeline in the side panel. Stop if it says "Station not verified" or "Verification not available", since the station's OpenRouter account may then log your prompts. Leave your name, addresses and other identifying details out of prompts.`,
  },
  {
    name: 'Check',
    text: `Before you withdraw, note the ETH amount under Balance details and choose New Chat, which bills your last chat. If the amount has not fallen, chat again and repeat this. A withdrawal before that bill [carries the number of your last chat](${SRC}protocol/rust/crates/zkapi-browser/src/lib.rs#L416-L418) and ties it to your deposit.`,
  },
  {
    name: 'Withdraw',
    text: `Withdraw before the deposit expires, about ${v.noteTtl} after you made it. After that you can lose all of it. If the app refuses because a chat is still unbilled, [withdraw with our script](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkapi/verificationSteps-recovery.md#withdraw-with-the-script) before then. It ties that chat to your deposit, and Open Anonymity can dispute it for 24 hours.`,
  },
]
