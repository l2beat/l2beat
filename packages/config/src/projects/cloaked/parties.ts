import { defineParties, futureBreak, noProofs } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const STEALTH =
  'https://github.com/cloakedxyz/clkd-stealth/blob/9eb359efdd4ea31f5504bf81e57dcfe6f966dc14/src/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/cloaked/'

const RELEASE = {
  to: 'good',
  text: 'Publish the source and a build recipe that gives the same hash. Put each release, vault included, on IPFS and let users create and unlock accounts there with a backup file of random keys.',
} as const

const CROWD = {
  to: 'good',
  text: 'Send each account one public token at a separate address and reach 1,000 of them, as Fluidkey did with its score. Or reach 1,000 separate users in our count of fee payers.',
} as const

const FEE_PAYERS = {
  title: '7,075 fee payers and the payments that join them',
  url: VERIFICATION + 'verificationSteps-anonymity.md',
  checked: '2026-12-31',
}

const RECOVERY = {
  title: 'Deriving and spending from an address that Cloaked never issued',
  url: VERIFICATION + 'verificationSteps-recovery.md',
  checked: '2026-12-24',
}

export const cloakedParties = defineParties({
  scope:
    'Sign up with a passkey, receive ETH at a fresh Ethereum address and spend it in the web app. The ratings exclude names, payment links, swaps and Incognito.',
  start: { party: 'servers', property: 'privacy' },
  public: {
    privacy: {
      sentiment: 'warning',
      text: "About 7,000 addresses have paid Cloaked's fee on five chains. We count ten as one user, since each payment uses a new address. Any of these roughly 700 users could own your address.",
      improvement: CROWD,
      sources: [FEE_PAYERS],
    },
  },
  app: {
    who: 'Cloaked, which hosts the web app and its signing vault',
    privacy: {
      sentiment: 'bad',
      text: 'Cloaked can change the page at any visit and read every payment you receive.',
      improvement: RELEASE,
      sources: [{ section: 'reference-app', title: 'Hosted web app' }],
    },
    safety: {
      sentiment: 'bad',
      text: 'A changed page can copy your spending key when you unlock the vault.',
      improvement: RELEASE,
      sources: [
        { section: 'reference-app', title: 'Hosted web app' },
        {
          title: 'The passkey output becomes the spending key',
          url: STEALTH + 'client/genKeys.ts#L34-L56',
        },
      ],
    },
  },
  servers: {
    who: "Cloaked's API, indexer and relayer",
    privacy: {
      sentiment: 'bad',
      text: "Cloaked's server holds your viewing key and sees every payment you receive.",

      improvement: {
        to: 'good',
        text: "Add a local mode that derives addresses from viewing key `node 1`, keeps it in the vault and uses only the user's RPC. Let the recovery tool derive it too.",
      },
      sources: [
        {
          title: 'Viewing key and public spending key shared with the server',
          url: STEALTH + 'client/deriveServerBoundKeys.ts#L10-L53',
        },
        {
          title: 'The vault posts the viewing key of a passkey account',
          url:
            VERIFICATION +
            'verificationSteps-recovery.md#fields-the-vault-signs',
          checked: '2026-12-25',
        },
      ],
    },
    liveness: {
      sentiment: 'bad',
      verdict: 'lock funds',
      text: "Cloaked's server gives each address a number that you need to compute its key. It can lock your funds behind a number too high to search for.",

      improvement: {
        to: 'warning',
        text: 'Let the vault refuse address numbers above 100,000.',
      },
      sources: [
        {
          title: 'Addresses at numbers that no search reaches',
          url:
            VERIFICATION +
            'verificationSteps-recovery.md#highest-address-number',
          checked: '2026-12-24',
        },
        RECOVERY,
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'The vault signs only the recipient and amount you entered. Cloaked can report a send as failed and execute it later. A second try from another address then pays twice. A second try from the same address can too, because the vault does not check its sequence number.',
      improvement: {
        to: 'good',
        text: 'Let the vault sign a second try only from the same address with the sequence number of the first.',
      },
      sources: [
        {
          title: 'Checks of the vault before a send',
          url:
            VERIFICATION +
            'verificationSteps-recovery.md#fields-the-vault-signs',
          checked: '2026-12-25',
        },
      ],
    },
  },
  keyholders: {
    who: 'Two keys that each control all Cloaked names',
    privacy: {
      sentiment: 'good',
      text: "The two keys' only power over the contracts is how names resolve.",
      sources: [{ section: 'upgrades-and-governance' }],
    },
    liveness: {
      sentiment: 'good',
      text: 'Your address is a plain account. The first send adds a contract that no admin can change. The two name keys have no power over it.',
      sources: [
        {
          title: 'The delegate contract has no admin',
          url: `${VERIFICATION}verificationSteps-recovery.md#spending`,
        },
        {
          title: 'The spending key and a shared secret give the address key',
          url: STEALTH + 'client/genStealthPrivateKey.ts#L17-L34',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'Only a key derived from your spending key controls the address. The two keys can redirect payments to your name, which the scope excludes.',
      sources: [
        {
          title: "The address is built from the recipient's public key",
          url: STEALTH + 'shared/genStealthAddress.ts#L12-L46',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
  },
  codebreaker: {
    privacy: futureBreak({
      text: 'Breaking the curve secp256k1 opens accounts made with a known email address or with a wallet that has sent a transaction. Passkey accounts like yours stay closed. By our count under Public, fewer than 1,000 of them remain to hide you.',
      improvement:
        'Send each account with a passkey or random keys one public token at a separate address. Reach 1,000 of them.',
      sources: [
        FEE_PAYERS,
        {
          title:
            'A wallet signature and four digits give all keys of an account',
          url: STEALTH + 'client/genCloakedMessage.ts#L13-L48',
        },
        {
          title:
            'The email login returns a public key to anyone who names the email',
          url: 'https://app.unpkg.com/@toruslabs/torus.js@19.0.0/files/dist/lib.esm/index.js#L525-L549',
          checked: '2026-12-31',
        },
        {
          title: 'Two passkey outputs give the spending and viewing keys',
          url: STEALTH + 'client/genKeys.ts#L34-L56',
        },
      ],
    }),
    safety: noProofs({
      title: "The address is built from the recipient's public key",
      url: STEALTH + 'shared/genStealthAddress.ts#L12-L46',
    }),
  },
})

export const cloakedAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `${A.ipHidingRoute('a regular browser')} ${toolLink('torBrowser')} turns off passkeys.`,
    outside: true,
  },
  {
    name: 'Sign up',
    text: "Pick a username that says nothing about you and choose Create passkey below the email field. Open Backup under the gear icon, download the file and keep its password, since the passkey works only on Cloaked's domain. Link no ENS name of yours.",
  },
  {
    name: 'Receive',
    text: 'Create a fresh address for each payment and click its shield icon. Share it only if "Address matched your keys on this device" appears and its number is close to your last one. Otherwise Cloaked could hand out an address that is not yours or that you cannot recover. Avoid names and payment links, since Cloaked chooses the address behind them.',
  },
  {
    name: 'Spend',
    text: 'On the send screen open "Select addresses" and tick a single address. Paste an address with no public link to you instead of a name, which Cloaked resolves. Space out related payments and avoid distinctive amounts.',
  },
  {
    name: 'Check',
    text: `If a send fails or hangs, look on a block explorer for a payment from its sending address to the recipient, internal and token transfers included. If there is one, do not send again. Otherwise send again from that address only. Check in the signing details that this empties it, which stops the first send. If it does not, cancel and move its whole balance to a fresh address with the [recovery tool](${VERIFICATION}verificationSteps-recovery.md#spending). Receive nothing at the old address again.`,
    outside: true,
  },
]
