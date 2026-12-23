import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'
import type { PrivacyAdviceStep } from '../../types'

const STEALTH =
  'https://github.com/cloakedxyz/clkd-stealth/blob/9eb359efdd4ea31f5504bf81e57dcfe6f966dc14/src/'
const DOCS = 'https://clkd.xyz/docs/'
const HOW_IT_WORKS = DOCS + 'how-it-works'
const PRIVACY = DOCS + 'privacy'

const RELEASE = {
  to: 'good',
  text: "Publish the vault's source and a release that users can rebuild and load by its hash.",
} as const

export const cloakedParties = defineParties({
  scope:
    'Receive a payment at a fresh Ethereum address and spend it using a passkey account. This excludes payment links and Incognito.',
  public: {
    privacy: {
      sentiment: 'good',
      text: 'A fee payment can identify a Cloaked address. Spending from several addresses together links them onchain.',
      sources: [
        {
          title: 'Address derivation from server-held ephemeral material',
          url: STEALTH + 'shared/genStealthAddress.ts#L17-L58',
        },
        {
          title:
            'Advanced Control lets you avoid linking addresses in one send',
          url: HOW_IT_WORKS + '#sending-funds',
          checked: '2026-12-19',
        },
        {
          title: 'Deterministic ephemeral keys stay offchain',
          url: STEALTH + 'shared/deriveDeterministicEphemeralKey.ts#L35-L68',
        },
        {
          title:
            '2,631 addresses paid the fee Safe by 29 October 2026, including 966 in the preceding 90 days',
          url: 'https://etherscan.io/address/0x145444c66A32A0464059D400Dc488CCf4704f9B5#internaltx',
          checked: '2026-10-29',
        },
      ],
    },
  },
  app: {
    privacy: {
      sentiment: 'bad',
      text: 'Cloaked serves a vault that derives your viewing key on each visit, including inside the extension.',
      improvement: RELEASE,
      sources: [
        { section: 'reference-app', title: 'Hosted vault and delivery' },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: 'A changed vault can copy your spending keys when you unlock it.',
      improvement: RELEASE,
      sources: [
        { section: 'reference-app', title: 'Reference app and build details' },
        {
          title: 'Offline recovery of individual address keys',
          url: 'https://github.com/cloakedxyz/clkd-recovery/tree/8637d8d6a138983f33d19c151cb93c81b707ea8b',
        },
      ],
    },
  },
  servers: {
    privacy: {
      sentiment: 'bad',
      text: "Cloaked's servers hold each account's viewing key and create every receiving address.",
      improvement: {
        to: 'good',
        text: "Create addresses and keep the viewing key on the device, and read the chain through the user's own RPC. Relay payments through a built-in IP-hiding route, without naming the account.",
      },
      sources: [
        {
          title:
            'Cloaked’s privacy policy covers account data and RPC providers',
          url: PRIVACY,
          checked: '2026-11-20',
        },
        {
          title: 'Viewing key and public spending key shared with the server',
          url: STEALTH + 'client/deriveServerBoundKeys.ts#L16-L53',
        },
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: 'Cloaked can stop issuing new addresses and relaying payments. Its recovery tool lets you spend existing payments one address at a time.',
      improvement: {
        to: 'good',
        text: "Let the app create addresses, find payments and spend them through any RPC, without Cloaked's servers.",
      },
      sources: [
        {
          title: 'Offline recovery of individual address keys',
          url: 'https://github.com/cloakedxyz/clkd-recovery/tree/8637d8d6a138983f33d19c151cb93c81b707ea8b',
        },
        { section: 'reference-app', title: 'Reference app and build details' },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'Cloaked’s API supplies the address you share. A substituted address would divert that payment.',
      improvement: {
        to: 'good',
        text: "Let the app create or check each receiving address itself, and resolve payee names through the user's RPC.",
      },
      sources: [
        {
          title:
            'The app requests a new address from the payment-address endpoint',
          url: 'https://app.clkd.xyz/_next/static/chunks/1796-4717dfdbaaa74a2a.js',
          checked: '2026-12-16',
        },
      ],
    },
  },
  keyholders: {
    privacy: {
      sentiment: 'good',
      text: 'The resolver plays no part when a payer uses the address directly.',
      sources: [{ contract: 'OffchainResolver' }],
    },
    liveness: {
      sentiment: 'good',
      text: 'You can spend an existing payment with its address key, even if Cloaked stops relaying transactions.',
      sources: [
        {
          title: 'Offline recovery of individual address keys',
          url: 'https://github.com/cloakedxyz/clkd-recovery/tree/8637d8d6a138983f33d19c151cb93c81b707ea8b',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'A payment to a fresh address goes directly to that address. Neither the resolver signer nor the owner of clkd.eth can redirect it.',
      sources: [
        { contract: 'OffchainResolver' },
        {
          title: 'Address derived from the recipient’s keys',
          url: STEALTH + 'shared/genStealthAddress.ts#L17-L58',
        },
      ],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'good',
      text: 'With passkey signup, the chain publishes neither address announcements nor the secret that derives your addresses.',
      sources: [
        {
          title:
            'Stealth signing keys mix the spending key with a hashed secret',
          url: STEALTH + 'client/genStealthPrivateKey.ts#L17-L34',
        },
        {
          title:
            'Four-digit PIN and wallet address determine the signed message',
          url: STEALTH + 'client/genCloakedMessage.ts#L15-L48',
        },
        {
          title: 'Independent secrets, including two WebAuthn PRF outputs',
          url: STEALTH + 'client/genKeys.ts#L7-L67',
        },
        {
          title: "Web3Auth returns an email's public key without a login",
          url: 'https://unpkg.com/@toruslabs/torus.js@19.0.0/dist/lib.esm/index.js',
          checked: '2026-12-04',
        },
      ],
    },
    safety: NO_TRUSTED_SETUP,
  },
})

export const cloakedAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Sign up',
    text: `Create your account with a passkey, not from a wallet signature or email. Keep the backup file from setup, since the passkey works only on Cloaked's domain. Leave your own ENS name unlinked.`,
  },
  {
    name: 'Receive',
    text: 'Share a fresh address for each payment. A payment link lets Cloaked choose the address for the payer. A name lets the resolver redirect the payment.',
  },
  {
    name: 'Spend',
    text: 'Spend one address at a time with Advanced Control, and send to destinations with no public link to you. Space out related payments and avoid distinctive amounts. A payee can trace the change of their payment, so choose which address pays whom.',
  },
]
