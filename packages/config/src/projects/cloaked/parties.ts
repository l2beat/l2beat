import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'
import type { PrivacyAdviceStep } from '../../types'

const STEALTH =
  'https://github.com/cloakedxyz/clkd-stealth/blob/9eb359efdd4ea31f5504bf81e57dcfe6f966dc14/src/'
const DOCS = 'https://clkd.xyz/docs/'
const HOW_IT_WORKS = DOCS + 'how-it-works'
const PRIVACY = DOCS + 'privacy'

export const cloakedParties = defineParties({
  scope:
    'Receive a payment at a fresh Ethereum address and spend it using a passkey account. This excludes payment links and Incognito.',
  public: {
    see: {
      sentiment: 'good',
      text: 'Cloaked’s relayers identify its users as a group, without naming the account behind each address.',
      sources: [
        {
          title: 'Address derivation from server-held ephemeral material',
          url: STEALTH + 'shared/genStealthAddress.ts#L17-L58',
        },
        {
          title: 'Input selection, Advanced Control and change',
          url: HOW_IT_WORKS + '#sending-funds',
        },
        {
          title: 'A multi-address send links those addresses',
          url: HOW_IT_WORKS + '#what-is-visible-onchain',
        },
        {
          title: 'Documented links and change handling',
          url: HOW_IT_WORKS + '#what-is-visible-onchain',
        },
        {
          title: 'Deterministic ephemeral keys stay offchain',
          url: STEALTH + 'shared/deriveDeterministicEphemeralKey.ts#L35-L68',
        },
        {
          title:
            'Fee Safe payers: 2,631 stealth addresses since launch, 966 in the 90 days to 2026-10-29',
          url: 'https://etherscan.io/address/0x145444c66A32A0464059D400Dc488CCf4704f9B5#internaltx',
        },
        {
          title: 'Relay fee receiver for Privacy Pools withdrawals',
          url: 'https://api.clkd.xyz/relayer/details?chainId=1&assetAddress=0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
        },
      ],
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'Cloaked serves a vault that derives your viewing key on each visit, including inside the extension.',
      sources: [
        { section: 'reference-app', title: 'Hosted vault and delivery' },
      ],
    },
    take: {
      sentiment: 'bad',
      text: 'A changed vault can copy your spending keys when you unlock it.',
      sources: [
        { section: 'reference-app', title: 'Reference app and build details' },
        {
          title: 'Offline recovery of individual address keys',
          url: 'https://github.com/cloakedxyz/clkd-recovery/tree/8637d8d',
        },
      ],
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: "Cloaked's servers hold each account's viewing key and create every receiving address.",
      sources: [
        {
          title:
            'Privacy policy: RPC providers such as Alchemy receive personal data',
          url: PRIVACY,
        },
        {
          title: 'Viewing key and public spending key shared with the server',
          url: STEALTH + 'client/deriveServerBoundKeys.ts#L16-L53',
        },
        {
          title: 'Privacy policy: retained pool associations and account data',
          url: PRIVACY,
        },
      ],
    },
    stop: {
      sentiment: 'bad',
      text: 'Cloaked can stop issuing new addresses and relaying payments. Its recovery tool lets you spend existing payments one address at a time.',
      sources: [
        {
          title: 'Offline recovery of individual address keys',
          url: 'https://github.com/cloakedxyz/clkd-recovery/tree/8637d8d',
        },
        { section: 'reference-app', title: 'Reference app and build details' },
      ],
    },
    take: {
      sentiment: 'warning',
      text: 'Cloaked’s API supplies the address you share. A substituted address would divert that payment.',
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
    see: {
      sentiment: 'good',
      text: 'The resolver plays no part when a payer uses the address directly.',
      sources: [{ contract: 'OffchainResolver' }],
    },
    stop: {
      sentiment: 'good',
      text: 'You can spend an existing payment with its address key, even if Cloaked stops relaying transactions.',
      sources: [
        {
          title: 'Offline recovery of individual address keys',
          url: 'https://github.com/cloakedxyz/clkd-recovery/tree/8637d8d',
        },
      ],
    },
    take: {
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
    see: {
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
    take: NO_TRUSTED_SETUP,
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
