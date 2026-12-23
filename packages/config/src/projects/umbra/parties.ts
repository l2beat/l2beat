import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const UMBRA =
  'https://github.com/ScopeLift/umbra-protocol/blob/8def54a0df702f9b45ca7c33b4a38cef934ed95e/'
const ANALYSIS = 'https://arxiv.org/html/2308.01703v2'

const RELEASE = {
  to: 'good',
  text: 'Publish a release that users can rebuild and load by its hash.',
} as const

export const umbraParties = defineParties({
  scope:
    'Receive an ERC-20 payment at a stealth address and withdraw it on Ethereum using the hosted Umbra app.',
  public: {
    privacy: {
      sentiment: 'good',
      text: 'A payment could belong to anyone registered when it was sent. Reusing a withdrawal address can identify the recipient.',
      sources: [
        {
          contract: 'Umbra',
          title: 'Announcement and TokenWithdrawal publish the fund path',
        },
        {
          contract: 'StealthKeyRegistry',
          title: 'StealthKeyChanged publishes recipients and key changes',
        },
        {
          title:
            'Matching decrypts the secret with the viewing key and checks the stealth address',
          url: UMBRA + 'umbra-js/src/classes/Umbra.ts#L701-L715',
        },
        {
          title:
            'Kovács and Seres: reuse heuristics and their reach on mainnet (sections 6 and 7)',
          url: ANALYSIS + '#S6',
        },
        {
          title:
            'The app warns about registered, named and sender destinations, and lets the user proceed',
          url: UMBRA + 'frontend/src/utils/address.ts#L146-L234',
        },
      ],
    },
  },
  app: {
    privacy: {
      sentiment: 'bad',
      text: 'ScopeLift can change the hosted page to read your viewing key and identify your payments.',
      improvement: RELEASE,
      sources: [
        { section: 'reference-app', title: 'Reference app and build details' },
        {
          title: 'Viewing and spending keys in the app',
          url:
            UMBRA + 'frontend/src/components/AccountReceiveTable.vue#L936-L947',
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: 'The page derives the key that signs withdrawals. A changed page can use it without a separate wallet prompt.',
      improvement: RELEASE,
      sources: [
        {
          title: 'Withdrawal key and local signing',
          url:
            UMBRA + 'frontend/src/components/AccountReceiveTable.vue#L782-L819',
        },
        { section: 'reference-app', title: 'Reference app and build details' },
      ],
    },
  },
  servers: {
    privacy: {
      sentiment: 'bad',
      text: 'The hosted app queries the indexer with your registered address. Its withdrawal requests let ScopeLift associate the payments you spend with that address.',
      improvement: {
        to: 'good',
        text: 'Look up announcements and balances in bulk, and keep the registered address out of every request.',
      },
      sources: [
        {
          title:
            "Sending checks the recipient against a sanctions list through the app's mainnet RPC",
          url: UMBRA + 'umbra-js/src/classes/Umbra.ts#L219-L227',
        },
        {
          title: 'Connecting checks the wallet address through the same RPC',
          url: UMBRA + 'frontend/src/store/wallet.ts#L335',
        },
        {
          title: 'Withdrawing checks the destination through the same RPC',
          url: UMBRA + 'frontend/src/components/AccountReceiveTable.vue#L788',
        },
        {
          title:
            'Matched stealth addresses go to the wallet RPC in one balance call',
          url:
            UMBRA + 'frontend/src/components/AccountReceiveTable.vue#L658-L677',
        },
        {
          title: 'The wallet library sends the wallet address to Reown',
          url: 'https://app.umbra.cash',
          checked: '2026-12-02',
        },
        {
          title:
            "Each scan first asks the indexer for the connected wallet's registration",
          url: UMBRA + 'umbra-js/src/utils/utils.ts#L336-L349',
        },
        {
          title: "Every withdrawal sends the destination to the operator's API",
          url: UMBRA + 'frontend/src/utils/address.ts#L195-L207',
        },
        {
          title: 'Token withdrawals send the stealth address to the relayer',
          url:
            UMBRA + 'frontend/src/components/AccountReceiveTable.vue#L819-L820',
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'If ScopeLift refuses to relay, export the stealth key and withdraw directly. Pay gas from a wallet with no link to you.',
      improvement: {
        to: 'good',
        text: 'Let users pick another relayer, or submit a withdrawal from any wallet inside the app.',
      },
      sources: [
        { contract: 'Umbra' },
        {
          title: 'Withdrawal key and local signing',
          url:
            UMBRA + 'frontend/src/components/AccountReceiveTable.vue#L782-L819',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'The payer’s RPC can substitute the recipient’s stealth keys and redirect that payment.',
      improvement: {
        to: 'good',
        text: "Let the payer's app check the recipient's keys with a light client, so its RPC cannot replace them.",
      },
      sources: [
        {
          title:
            'The registry read stores no block, so the lookup repeats on every scan',
          url: UMBRA + 'frontend/src/store/wallet.ts#L642-L652',
        },
      ],
    },
  },
  keyholders: {
    privacy: {
      sentiment: 'good',
      text: 'The registry publishes viewing keys in public form. Only the corresponding secret keys let recipients identify payments.',
      sources: [{ contract: 'StealthKeyRegistry' }],
    },
    liveness: {
      sentiment: 'bad',
      text: 'The owner can set a toll that stops new payments. The toll does not apply to withdrawals.',
      improvement: {
        to: 'good',
        text: 'Renounce ownership of the contract while the toll is zero.',
      },
      sources: [
        { contract: 'Umbra', title: 'Toll on sends and direct withdrawals' },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'The owner sets the toll on new payments and cannot spend existing balances.',
      sources: [{ contract: 'Umbra' }],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'bad',
      text: 'An elliptic-curve break decrypts each announcement and matches past payments to their recipients from public data alone.',
      improvement: {
        to: 'good',
        text: 'Encrypt announcements with a post-quantum key exchange, using keys that do not come from a wallet signature.',
      },
      sources: [
        {
          contract: 'Umbra',
          title: 'Announcement archives the one-time key and ciphertext',
        },
        {
          contract: 'StealthKeyRegistry',
          title: 'Historical public viewing and spending keys',
        },
        {
          title: 'A shared secret from elliptic-curve keys encrypts the secret',
          url: UMBRA + 'umbra-js/src/classes/KeyPair.ts#L121-L157',
        },
        {
          title:
            'The standard public key option takes the key from a transaction the recipient sent',
          url: UMBRA + 'umbra-js/src/utils/utils.ts#L328-L333',
        },
      ],
    },
    safety: NO_TRUSTED_SETUP,
  },
})

export const umbraAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: A.torBrowser,

    outside: true,
  },
  {
    name: 'Register',
    text: 'Register long before anyone pays you.',
  },
  {
    name: 'Withdraw',
    text: 'Withdraw each payment to its own fresh address that is not registered and has no public link to you. For tokens, use the relayer, so no wallet of yours pays gas for the receiving address.',
  },
]
