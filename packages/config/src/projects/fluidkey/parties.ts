import { defineParties, futureBreak, noProofs } from '../../common/parties'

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
    start: { party: 'servers', property: 'safety' },
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'Once you spend from it, your Safe shows that auto-earn was off when it was made. About 3,300 Safes on Ethereum show the same, and we count ten as one user. Spending from several Safes together links them.',
        improvement: {
          to: 'good',
          text: 'Give every Safe the same setup and modules, whether or not its owner uses auto-earn. Let the auto-earn module act only with a signature of the owner.',
        },
        sources: [
          {
            title: 'Safes by setup, Ethereum block 26,754,000',
            url: VERIFICATION + 'verificationSteps-anonymity.md',
            checked: '2027-01-01',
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
            url: KIT + 'generateKeysFromSignature.ts#L12-L36',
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
          text: "Add a local mode that derives Safes from viewing key `node 1`, keeps it on the device and reads through the user's RPC. Relay its signed sends without a login and let SARA derive it too.",
        },
        sources: [
          {
            title: 'The web app sends the server your viewing key at signup',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#data-sent-and-signed',
            checked: '2026-12-31',
          },
          {
            title: 'Part of the viewing key that the service receives',
            url: KIT + 'extractViewingPrivateKeyNode.ts#L4-L30',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        verdict: 'lock funds',
        text: "Fluidkey's server gives each Safe a number that you need to compute its key. It can lock your funds behind a number too high for the open recovery app SARA to find.",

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
        text: "Fluidkey's server creates your receiving addresses and can return one that is not yours. You confirm once and the app signs every transfer the server lists, to any recipient and from all your Safes. The server can also report a transfer as failed and execute it later, and a second try can then pay twice.",

        improvement: {
          to: 'good',
          text: `Let "Verify address ownership" derive the address from the user's keys. Let the app refuse transfers beyond the recipient and amount entered and the fee shown, and second tries with other Safes or nonces.`,
        },
        sources: [
          {
            title: 'One confirmation signs every step the server lists',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#data-sent-and-signed',
            checked: '2026-12-31',
          },
        ],
      },
    },
    keyholders: {
      who: `A ${v.resolverStats} multisig over names, a ${v.earnStats} multisig over auto-earn and the score token`,
      privacy: {
        sentiment: 'good',
        text: 'The multisigs control names, auto-earn and the score token. None of them opens a payment.',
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
            url: KIT + 'generateStealthPrivateKey.ts#L10-L21',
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
      privacy: futureBreak({
        text: "A wallet's first transaction publishes its public key. Breaking the curve secp256k1 then opens every account with such a sign-in wallet, since a program can try all PINs. We cannot tell how many other accounts would stay closed and hide you.",
        improvement:
          'Give new accounts a random 128-bit code instead of the four-digit PIN and let SARA accept it. Reach 1,000 such accounts with the same Safe setup and prove their number onchain.',
        sources: [
          {
            title:
              'Finding the PIN and the Safes from the key of a sign-in wallet',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#keys-from-the-sign-in-wallet',
            checked: '2026-12-31',
          },
          {
            title:
              'Only the PIN and the wallet address enter the signed message',
            url: KIT + 'utils/generateFluidkeyMessage.ts#L10-L23',
          },
        ],
      }),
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
    text: 'Create a new wallet on your phone and never send a transaction from it, which would publish its public key. Give the phone its own IP-hiding route.',
    outside: true,
  },
  {
    name: 'Sign in',
    text: `${A.torBrowser} Under Advanced choose Connect Wallet, pick the phone wallet from the list and scan the code. Skip the Google, Apple, email and Farcaster logins, since Privy then [holds at least part of your key](https://docs.privy.io/security/wallet-infrastructure/architecture).`,
    outside: true,
  },
  {
    name: 'Back up',
    text: 'Set a PIN, leave "Backup PIN with Fluidkey" off and skip auto-earn. Keep the PIN and the recovery phrase of the wallet.',
    outside: true,
  },
  {
    name: 'Receive',
    text: 'Choose "Refresh one-time address" for each payment. Share the address itself, since Fluidkey can redirect a name. For a large payment, first check the address with SARA as described under Recovery. Once a payment arrives, open it in the activity list and add its payer under "Select Labels".',
  },
  {
    name: 'Spend',
    text: `Change "Using labels: All" to a single label, since a send from several payers' Safes links them, and send to an address with no public link to you.`,
  },
]
