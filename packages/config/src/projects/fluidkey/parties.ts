import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const KIT =
  'https://github.com/fluidkey/fluidkey-stealth-account-kit/blob/2a4ccfafef127165c11ba16fc16235c919698ec2/src/'
const EARN =
  'https://github.com/fluidkey/fluidkey-earn-module/blob/122cde19940d06b94c0027f4cd2e22e7fa19129a/src/FluidkeyEarnModule.sol'
const SARA =
  'https://github.com/fluidkey/sara/blob/e6e4fcd9e718722948b82fa0e819e0c4fca46e0d'
const DOCS = 'https://docs.fluidkey.com/'
const WALKTHROUGH = DOCS + 'technical-documentation/technical-walkthrough/'

const RELEASE = {
  to: 'good',
  text: "Publish the app's source and a release that users can rebuild and load by its hash.",
} as const

export const fluidkeyParties = defineParties({
  scope:
    'Receive payments at fresh Safe addresses on Ethereum and spend them without auto-earn or Hide Trail.',
  public: {
    privacy: {
      sentiment: 'good',
      text: 'Claims of Fluidkey’s score token show thousands of possible owners for a fresh Safe.',
      sources: [
        {
          title: 'Counterfactual receiving Safe and one-time stealth signer',
          url: WALKTHROUGH + '#3-stealth-accounts',
          checked: '2026-12-19',
        },
        {
          title: 'Safe owner and initialization data determine the address',
          url: KIT + 'predictStealthSafeAddress.ts#L32-L104',
        },
        {
          title: 'Labels limit which Safes fund a send',
          url: DOCS + 'readme/labels/',
          checked: '2026-12-19',
        },
        {
          contract: 'FluidkeyScore',
          title: 'Score holders, one address per claiming account',
        },
        {
          title: 'Score claimed in the app, based partly on total balance',
          url: DOCS + 'readme/score/',
          checked: '2026-12-19',
        },
        {
          title:
            'The score accrues on a stealth address that holds nothing else',
          url: 'https://www.fluidkey.com/blog/fluidkey-score',
          checked: '2026-12-19',
        },
        {
          contract: 'SmartAccountRelayer',
          title:
            "Fluidkey's relayer contract submits every send and auto-earn deposit",
        },
        {
          title:
            'Shared derivation path permits the same address on several chains',
          url: WALKTHROUGH + '#3a-stealth-signer-derivation',
          checked: '2026-12-19',
        },
      ],
    },
  },
  app: {
    privacy: {
      sentiment: 'bad',
      text: 'Fluidkey, or whoever controls app.fluidkey.com, serves closed code at each visit that reads every address.',
      improvement: RELEASE,
      sources: [
        { section: 'reference-app', title: 'Reviewed Fluidkey web app' },
        {
          title: 'Web sign-ins without an existing wallet use Privy',
          url: DOCS + 'readme/account-set-up/',
          checked: '2026-12-19',
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: 'A changed Fluidkey page can copy your spending key.',
      improvement: RELEASE,
      sources: [
        { section: 'reference-app', title: 'Reference app and build details' },
        {
          title: 'Derivation of the viewing and spending keys',
          url: KIT + 'generateKeysFromSignature.ts#L11-L36',
        },
      ],
    },
  },
  servers: {
    privacy: {
      sentiment: 'bad',
      text: "Fluidkey's server gets the viewing key at signup and regenerates every Safe of the account.",
      improvement: {
        to: 'good',
        text: "Create addresses and keep the viewing key on the device, and read the chain through the user's own RPC. Relay payments through a built-in IP-hiding route, without naming the account.",
      },
      sources: [
        {
          title: 'Private viewing key shared with the service',
          url: KIT + 'extractViewingPrivateKeyNode.ts#L14-L30',
        },
        {
          section: 'reference-app',
          title: 'The web app sends the viewing key to Fluidkey at signup',
        },
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: 'Without Fluidkey you lose automatic address generation and payment discovery. You can recover existing Safes with SARA and spend through Eternal Safe.',
      improvement: {
        to: 'good',
        text: "Let the app create addresses, find payments and spend them through any RPC, without Fluidkey's servers.",
      },
      sources: [
        {
          title: 'SARA recovery tool',
          url: SARA + '/src/components/GenerateKeysJourneyStep.tsx#L28-L90',
        },
        {
          title: 'Owner and initial configuration of each Safe',
          url: KIT + 'predictStealthSafeAddress.ts#L32-L104',
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: 'Fluidkey prepares the transfers for your payment. One confirmation signs the entire list, which can include transfers from every Safe.',
      improvement: {
        to: 'good',
        text: "Let the app derive receiving addresses and build transfers itself, or check both against the user's keys and request.",
      },
      sources: [
        {
          section: 'reference-app',
          title:
            'In the web app, useConfirmAction passes the quoted steps to buildAcceptStepApprovals',
        },
        {
          contract: 'SmartAccountRelayer',
          title: 'The relayer submits the signed Safe transactions',
        },
      ],
    },
  },
  keyholders: {
    privacy: {
      sentiment: 'good',
      text: 'The Safe records a one-time owner. It does not record the Fluidkey account.',
      sources: [
        {
          title: 'Owner and initial configuration of each Safe',
          url: KIT + 'predictStealthSafeAddress.ts#L32-L104',
        },
      ],
    },
    liveness: {
      sentiment: 'good',
      text: 'You can sign and submit a transaction from a recovered Safe without Fluidkey’s permission.',
      sources: [
        {
          title: 'Owner and initial configuration of each Safe',
          url: KIT + 'predictStealthSafeAddress.ts#L32-L104',
        },
        {
          title: 'Deriving the one-time signer',
          url: KIT + 'generateStealthPrivateKey.ts#L11-L21',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'A fresh Safe receives the payment directly. Without auto-earn, no relayer has permission to invest it.',
      sources: [
        { contract: 'OffchainResolver' },
        {
          title: 'Safe address and owner',
          url: KIT + 'predictStealthSafeAddress.ts#L32-L104',
        },
        { title: 'Enabling auto-earn', url: EARN + '#L243-L260' },
      ],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'good',
      text: 'No announcement links a Safe to your account. Use a fresh sign-in wallet that never sends a transaction.',
      sources: [
        {
          title: 'Stealth signer depends on a hashed shared secret',
          url: KIT + 'generateStealthPrivateKey.ts#L11-L21',
        },
        {
          title: 'Signature halves generate the viewing and spending keys',
          url: KIT + 'generateKeysFromSignature.ts#L11-L36',
        },
        {
          title: 'Wallet address and PIN determine the key-generation message',
          url: KIT + 'utils/generateFluidkeyMessage.ts#L10-L32',
        },
        {
          title: 'Recovery supports a four-digit PIN, defaulting to 0000',
          url: SARA + '/src/components/GenerateKeysJourneyStep.tsx#L28-L90',
        },
        {
          title:
            'A Farcaster account is registered with a signature from its custody address',
          url: 'https://github.com/farcasterxyz/contracts/blob/98945092577e4bce9dcdfd0b961b12c41db326ce/src/IdGateway.sol#L112-L143',
        },
      ],
    },
    safety: NO_TRUSTED_SETUP,
  },
})

export const fluidkeyAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Sign in',
    text: `${A.torBrowser} Connect a new wallet that has never sent a transaction, not a Google, Apple, email or Farcaster login. To recover funds with SARA, deploy from another wallet.`,

    outside: true,
  },
  {
    name: 'Receive',
    text: 'Share a fresh Safe address for each payment on each chain and label it by payer. A resolver can redirect payments by name. Leave auto-earn off so its relayers cannot move funds into vaults.',
  },
  {
    name: 'Spend',
    text: 'Send from one label at a time, to destinations with no public link to you.',
  },
]
