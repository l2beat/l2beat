import { defineParties, futureBreak, noProofs } from '../../common/parties'
import { toolLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const UMBRA =
  'https://github.com/ScopeLift/umbra-protocol/blob/8def54a0df702f9b45ca7c33b4a38cef934ed95e/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/umbra/'

const RELEASE = {
  to: 'good',
  text: 'Put each release on IPFS with a build recipe that gives the same hash.',
} as const

const RENOUNCE = {
  to: 'good',
  text: 'Renounce ownership of the contract while the toll is zero.',
} as const

export const umbraParties = defineParties({
  scope:
    "Register once, receive ETH at a stealth address on Ethereum and withdraw it in the hosted app. The ratings exclude tokens, which the app withdraws only through ScopeLift's relayer.",
  start: { party: 'keyholders', power: 'safety' },
  public: {
    privacy: {
      sentiment: 'good',
      text: 'If you withdraw to a fresh address, your payment could belong to any of about 12,000 registered accounts. A 2023 study traced 48.5% of withdrawals. Nearly all of those went to a registered address.',
      sources: [
        {
          title: '12,055 accounts registered by 31 December 2026',
          url: VERIFICATION + 'verificationSteps-anonymity.md',
          checked: '2026-12-31',
        },
        {
          title:
            'A 2023 study links 48.5% of mainnet payments to their recipient (Table 2)',
          url: 'https://arxiv.org/html/2308.01703v2#S7',
        },
      ],
    },
  },
  app: {
    who: 'ScopeLift, which hosts app.umbra.cash',
    privacy: {
      sentiment: 'bad',
      text: 'ScopeLift can change the page at any visit and read your viewing key.',
      improvement: RELEASE,
      sources: [
        { section: 'reference-app', title: 'Hosted web app' },
        {
          title: 'The page holds the viewing and spending keys',
          url: UMBRA + 'frontend/src/store/wallet.ts#L453-L457',
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: 'ScopeLift can change the page and copy your spending key.',
      improvement: RELEASE,
      sources: [
        {
          title: 'The page signs withdrawals without a wallet prompt',
          url:
            UMBRA + 'frontend/src/components/AccountReceiveTable.vue#L784-L797',
        },
      ],
    },
  },
  servers: {
    who: "ScopeLift's indexer, API and Alchemy endpoint, the wallet's RPC provider",
    privacy: {
      sentiment: 'bad',
      text: "ScopeLift's servers see your registered address and the address you withdraw to in one session. The chain shows which payment went there. ScopeLift then knows that it is yours.",
      improvement: {
        to: 'good',
        text: "Send every read and broadcast through an RPC the user sets, as the app already scans when the indexer fails. Download all announcements without naming the registered address. Drop Reown's address lookup and the Gitcoin check that sends ScopeLift the withdrawal address.",
      },
      sources: [
        {
          title: 'Each scan asks the indexer for your registration',
          url: UMBRA + 'umbra-js/src/utils/utils.ts#L336-L347',
        },
        {
          title: 'Each withdrawal sends the destination to the API',
          url: UMBRA + 'frontend/src/utils/address.ts#L195-L207',
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: "The hosted app cannot connect or withdraw without ScopeLift's Alchemy endpoint. You can derive the payment's key from your wallet with a script and send the ETH through any RPC.",
      improvement: {
        to: 'good',
        text: 'Publish a release on IPFS with a setting for every RPC endpoint and without any address screening.',
      },
      sources: [
        {
          title: 'Finding and spending a payment with a script and an RPC',
          url:
            VERIFICATION +
            'verificationSteps-recovery.md#withdraw-with-only-an-rpc',
          checked: '2026-12-31',
        },
        {
          title: 'Each outage in the hosted app',
          url:
            VERIFICATION + 'verificationSteps-recovery.md#withdraw-in-the-app',
          checked: '2026-12-24',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: "The payer's RPC provider can return false public keys and redirect one payment before you notice. Your own provider can quote a false gas price and burn one withdrawal as fees.",
      improvement: {
        to: 'good',
        text: "Put the payee's public keys in the app's payment links and pay them without a lookup. Refuse a gas cost above the one the user has seen.",
      },
      sources: [
        {
          title: 'A payment redirected by false keys',
          url: VERIFICATION + 'verificationSteps-recovery.md#swap-the-keys',
          checked: '2026-12-24',
        },
        {
          title:
            'The withdrawal takes its gas price from the RPC, without a cap',
          url: UMBRA + 'umbra-js/src/utils/utils.ts#L781-L841',
        },
      ],
    },
  },
  keyholders: {
    who: "One key, held by the contract's deployer",
    privacy: {
      sentiment: 'good',
      text: 'The owner key only sets the fee on new payments (toll) and who collects it. It decrypts nothing.',
      sources: [{ contract: 'Umbra' }],
    },
    liveness: {
      sentiment: 'warning',
      text: 'The owner can raise the fee on new payments (toll) at once and without limit. A high toll stops them. Withdrawals pay none.',
      improvement: RENOUNCE,
      sources: [{ contract: 'Umbra', title: 'setToll and sendEth' }],
    },
    safety: {
      sentiment: 'warning',
      text: "The owner can raise the toll just before a payment. Only the total in the payer's wallet shows the new toll. No key can touch ETH you received.",
      improvement: RENOUNCE,
      sources: [
        { contract: 'Umbra', title: 'setToll and collectTolls' },
        {
          title: 'The app adds the current toll after the click',
          url: UMBRA + 'umbra-js/src/classes/Umbra.ts#L232-L249',
        },
      ],
    },
  },
  codebreaker: {
    privacy: futureBreak({
      text: "Breaking secp256k1, the curve of Ethereum's keys, links every past payment to its recipient.",
      improvement:
        'Register post-quantum viewing keys in the ERC-6538 registry and announce payments through the ERC-5564 contract. Create the keys at random, back them up in a file and reach 1,000 accounts that use them.',
      sources: [
        {
          title: 'An elliptic-curve secret encrypts each announcement',
          url: UMBRA + 'umbra-js/src/classes/KeyPair.ts#L121-L157',
        },
        {
          contract: 'StealthKeyRegistry',
          title: 'Public viewing and spending keys of every account',
        },
      ],
    }),
    safety: noProofs({ contract: 'Umbra' }),
  },
})

export const umbraAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `Install your wallet's Firefox extension in ${toolLink('torBrowser')} and open the app there. Under Settings at the bottom of the page, switch off "Error reporting" at each visit, since the browser forgets it when it closes.`,
    outside: true,
  },
  {
    name: 'Register',
    text: 'Open Setup in the app and choose "Setup account" weeks before you receive your first payment. A payment soon after a registration points to the new account.',
  },
  {
    name: 'Receive',
    text: 'Give payers your registered address or its ENS name. Ask a new payer for a small first payment and wait until the app shows it.',
  },
  {
    name: 'Withdraw',
    text: 'Withdraw each payment to its own fresh address. It must not be registered or have a public link to you.',
  },
]
