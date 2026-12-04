import {
  definePrivacyAdversaries,
  PRIVACY_ADVERSARY_SNIPPETS as S,
} from '../../common/privacyAdversaries'

const STEALTH =
  'https://github.com/cloakedxyz/clkd-stealth/blob/9eb359efdd4ea31f5504bf81e57dcfe6f966dc14/src/'
const DOCS = 'https://clkd.xyz/docs/'
const HOW_IT_WORKS = DOCS + 'how-it-works'
const PRIVACY = DOCS + 'privacy'

export const cloakedAdversaries = definePrivacyAdversaries({
  promise: {
    protects: 'recipient',
    text: 'Hides which account a receiving address belongs to. The payer knows the address it was given; sender, asset, amount and where the funds go next are public.',
  },
  cells: {
    publicObserver: {
      sentiment: 'good',
      exposureShort:
        'Each payment reaches a fresh address, and nothing onchain names the account behind it.',
      exposureContinued:
        'A send draws from several addresses in one transaction unless the user picks one with Advanced Control. Its change goes to a fresh address in the same transaction, which links the two.',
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
      ],
    },
    chainAnalyst: {
      sentiment: 'good',
      exposureShort:
        "Cloaked's relayers and fee Safe mark every spend as a Cloaked user's, so an address hides among all stealth addresses Cloaked has ever spent from.",
      exposureContinued:
        'Timing, distinctive amounts, recurring counterparties and change outputs cluster recipients further. Incognito withdrawals from Privacy Pools carry the same relayer and fee marks.',
      sources: [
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
    networkObserver: {
      sentiment: 'warning',
      exposureShort:
        "Cloaked's servers read and spend each account's addresses through RPC providers such as Alchemy, which can group them by account.",
      exposureContinued:
        "A linked ENS name, which the app reads through Alchemy, can tie such a group to the user. A payer who looks up the user's name gives their RPC the name and the new address. An email login hands the email to Web3Auth, whose key then derives the user's secrets.",
      sources: [
        {
          title:
            'Privacy policy: RPC providers such as Alchemy receive personal data',
          url: PRIVACY,
        },
        {
          contract: 'OffchainResolver',
          title:
            "Name lookups return the signed answer through the payer's RPC",
        },
      ],
    },
    privilegedInsider: {
      sentiment: 'bad',
      exposureShort:
        "Cloaked holds the viewing key, so it can regenerate every address and tie its activity to the user's account.",
      exposureContinued:
        "It also serves the closed-source app that handles the user's keys. Its relay submits both sides of every Incognito round trip through Privacy Pools and keeps the association.",
      sources: [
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
    futureAdversary: {
      sentiment: 'good',
      exposureShort:
        "No announcement is published to replay, and a passkey account's secrets do not follow from breaking its passkey.",
      exposureContinued: `Web3Auth returns an email account's public key to anyone who names the email, so that account opens while Web3Auth answers. ${S.walletSignatureAccounts('plus a four-digit PIN')}`,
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
  },
  advice: [
    {
      name: 'Sign up',
      text: `Create your account with a passkey, not from a wallet signature or email. Keep the backup file from setup, since the passkey works only on Cloaked's domain. Leave your own ENS name unlinked.`,
      against: ['networkObserver', 'futureAdversary'],
    },
    {
      name: 'Receive',
      text: 'Share a payment link or a fresh address for each payment instead of your name.',
      against: ['publicObserver', 'networkObserver'],
    },
    {
      name: 'Spend',
      text: 'Spend one address at a time with Advanced Control, and send to destinations with no public link to you. Space out related payments and avoid distinctive amounts. A payee can trace the change of their payment, so choose which address pays whom.',
      against: ['publicObserver', 'chainAnalyst'],
    },
  ],
})
