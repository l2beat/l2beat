import { defineParties, noProofs } from '../../common/parties'

import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const KIT =
  'https://github.com/fluidkey/fluidkey-stealth-account-kit/blob/2a4ccfafef127165c11ba16fc16235c919698ec2/src/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/fluidkey/'

const RELEASE = {
  to: 'good',
  text: 'Publish the source. Put each release on IPFS with a build recipe that gives the same hash.',
} as const

export const fluidkeyParties = (v: {
  /** Threshold and size of the multisig that owns the names, like "3/5". */
  resolverStats: string
  /** The same for the owner of the Earn module. */
  earnStats: string
}) =>
  defineParties({
    scope:
      'Sign in with your own wallet, receive ETH at a fresh Safe address on Ethereum and spend it in the web app. The ratings exclude names, auto-earn, sends through exchanges (Hide Trail) and bank transfers.',
    public: {
      privacy: {
        sentiment: 'good',
        text: "Fluidkey's onchain score marks about 4,700 accounts, each with one public address. Any of them could own a fresh Safe. Spending from several Safes together links them.",
        sources: [
          {
            title: '4,683 addresses held the score by 23 December 2026',
            url: VERIFICATION + 'verificationSteps-anonymity.md',
            checked: '2026-12-24',
          },
        ],
      },
    },
    app: {
      who: 'Fluidkey, which hosts app.fluidkey.com',
      privacy: {
        sentiment: 'bad',
        text: 'Fluidkey can change the page at any visit and read every payment you receive.',
        improvement: RELEASE,
        sources: [{ section: 'reference-app', title: 'Hosted web app' }],
      },
      safety: {
        sentiment: 'bad',
        text: 'A changed page can copy your spending key.',
        improvement: RELEASE,
        sources: [
          {
            title: 'A wallet signature gives the viewing and spending keys',
            url: KIT + 'generateKeysFromSignature.ts#L11-L36',
          },
        ],
      },
    },
    servers: {
      who: "Fluidkey's API, indexer and relayer",
      privacy: {
        sentiment: 'bad',
        text: "Fluidkey's server holds your viewing key and sees every payment you receive.",

        improvement: {
          to: 'good',
          text: "Create each address and find payments on the device with a new viewing key that never leaves it. Read the chain and send payments through the user's own RPC or a built-in IP-hiding route.",
        },
        sources: [
          {
            title: 'The web app sends the server your viewing key at signup',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#data-sent-and-signed',
            checked: '2026-12-25',
          },
          {
            title: 'Part of the viewing key that the service receives',
            url: KIT + 'extractViewingPrivateKeyNode.ts#L4-L30',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: "Fluidkey's server gives each Safe a number that you need to compute its key. It can pick a number too high to search for, which locks the funds. The open recovery app SARA cannot find a high number that you do not know.",

        improvement: {
          to: 'warning',
          text: 'Let "Verify address ownership" derive the address from the user\'s keys and refuse numbers above 100,000.',
        },
        sources: [
          {
            title: 'Safes at numbers that no search reaches',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#highest-safe-number',
            checked: '2026-12-24',
          },
          {
            title:
              'Deriving and spending from a Safe that Fluidkey never issued',
            url: VERIFICATION + 'verificationSteps-recovery.md',
            checked: '2026-12-24',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: "Fluidkey's server creates your receiving addresses and can return one that is not yours. You confirm once and the app signs every transfer the server lists. The list can name other recipients and all your Safes.",

        improvement: {
          to: 'good',
          text: 'Let "Verify address ownership" derive the address from the user\'s keys. Before the app signs, let it compare every transfer with the recipient and amount the user entered. Let a second try reuse the Safes and nonces of the first.',
        },
        sources: [
          {
            title: 'One confirmation signs every step the server lists',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#data-sent-and-signed',
            checked: '2026-12-25',
          },
        ],
      },
    },
    keyholders: {
      who: `A ${v.resolverStats} multisig over names, a ${v.earnStats} multisig over auto-earn`,
      privacy: {
        sentiment: 'good',
        text: 'The multisigs only control names and auto-earn. A payer who has your address looks up no name.',
        sources: [
          { contract: 'OffchainResolver' },
          { contract: 'FluidkeyEarnModule' },
        ],
      },
      liveness: {
        sentiment: 'good',
        text: 'Your Safe obeys one key that only you can derive. The two multisigs have no power over it.',
        sources: [
          {
            title: "The app's Safes match a 1/1 Safe without modules",
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#safes-fluidkey-never-issued',
            checked: '2026-12-24',
          },
          {
            title: 'The key of each Safe comes from your spending key',
            url: KIT + 'generateStealthPrivateKey.ts#L11-L21',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'Without auto-earn no module can move funds from your Safe. The resolver multisig can redirect payments to your name, which the scope excludes.',
        sources: [
          {
            title: "The app's Safes match a 1/1 Safe without modules",
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#safes-fluidkey-never-issued',
            checked: '2026-12-24',
          },
          { contract: 'OffchainResolver' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'good',
        text: 'The steps use a sign-in wallet that has never sent a transaction. Breaking elliptic curves then links none of your Safes. The app publishes nothing onchain that ties a Safe to your account.',
        sources: [
          {
            title: 'A hashed secret separates each one-time owner',
            url: KIT + 'generateStealthPrivateKey.ts#L11-L21',
          },
          {
            title: 'A wallet signature gives the viewing and spending keys',
            url: KIT + 'generateKeysFromSignature.ts#L11-L36',
          },
          {
            title: 'A fresh Safe carries no mark of its account',
            url:
              VERIFICATION +
              'verificationSteps-anonymity.md#limits-of-the-count',
            checked: '2026-12-24',
          },
        ],
      },
      safety: noProofs({
        title: "The app's Safes match a 1/1 Safe without modules",
        url:
          VERIFICATION +
          'verificationSteps-recovery.md#safes-fluidkey-never-issued',
        checked: '2026-12-24',
      }),
    },
  })

export const fluidkeyAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Phone wallet',
    text: 'Create a new wallet on your phone and never send a transaction from it. Give the phone its own IP-hiding route.',
    outside: true,
  },
  {
    name: 'Sign in',
    text: `${A.torBrowser} Under Advanced choose Connect Wallet, pick the phone wallet from the list and scan the code. Skip the Google, Apple, email and Farcaster logins, since Privy then [holds part of your key](https://docs.privy.io/security/wallet-infrastructure/architecture).`,
    outside: true,
  },
  {
    name: 'Back up',
    text: 'Set a PIN, leave "Backup PIN with Fluidkey" off and skip auto-earn. Keep the PIN and the recovery phrase of the wallet. They recover your Safes without Fluidkey, unless it gave one a number too high to search for.',
    outside: true,
  },
  {
    name: 'Receive',
    text: 'Choose "Refresh one-time address" for each payment. Share the address itself, since Fluidkey can redirect a name. Once a payment arrives, open it in the activity list and add its payer under "Select Labels".',
  },
  {
    name: 'Spend',
    text: 'Change "Using labels: All" to a single label and send to an address with no public link to you.',
  },
]
