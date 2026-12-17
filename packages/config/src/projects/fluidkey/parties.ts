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
const PRIVACY = 'https://www.fluidkey.com/privacy'

export const fluidkeyParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'Claims of Fluidkey’s score token show thousands of possible owners for a fresh Safe.',
      sources: [
        {
          title: 'Counterfactual receiving Safe and one-time stealth signer',
          url: WALKTHROUGH + '#3-stealth-accounts',
        },
        {
          title: 'Safe owner and initialization data determine the address',
          url: KIT + 'predictStealthSafeAddress.ts#L32-L104',
        },
        {
          title: 'Labels limit which Safes fund a send',
          url: DOCS + 'readme/labels/',
        },
        {
          contract: 'FluidkeyScore',
          title: 'Score holders, one address per claiming account',
        },
        {
          title: 'Score claimed in the app, based partly on total balance',
          url: DOCS + 'readme/score/',
        },
        {
          title:
            'The score accrues on a stealth address that holds nothing else',
          url: 'https://www.fluidkey.com/blog/fluidkey-score',
        },
        {
          contract: 'SmartAccountRelayer',
          title:
            "Fluidkey's relayer contract submits every send and auto-earn deposit",
        },
        {
          title: 'Auto-earn setup records the Safe that installs it',
          url: EARN + '#L243-L260',
        },
        {
          title:
            'Shared derivation path permits the same address on several chains',
          url: WALKTHROUGH + '#3a-stealth-signer-derivation',
        },
      ],
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'Fluidkey, or whoever controls app.fluidkey.com, serves closed code at each visit that reads every address.',
      sources: [
        {
          title: 'Served app, build entrypoint-4e96d22b',
          checked: '2026-11-11',
          url: 'https://app.fluidkey.com',
        },
        {
          title: 'Web keys are generated through a Privy embedded wallet',
          url: DOCS + 'readme/account-set-up/',
        },
      ],
    },
    take: {
      sentiment: 'bad',
      text: 'The same code holds the spending key and can export it.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: "Fluidkey's server gets the viewing key at signup and regenerates every Safe of the account.",
      sources: [
        {
          title: 'Private viewing key shared with the service',
          url: KIT + 'extractViewingPrivateKeyNode.ts#L14-L30',
        },
        {
          title: 'Verification results and identity attributes',
          url: PRIVACY,
        },
      ],
    },
    stop: {
      sentiment: 'bad',
      text: 'Fluidkey’s servers resolve names, generate addresses, find your Safes and submit sends. You can withdraw through the recovery app and Eternal Safe.',
    },
    take: {
      sentiment: 'bad',
      text: 'Fluidkey builds the transactions for a send. One confirmation can move funds from every Safe in your account.',
      sources: [
        {
          contract: 'OffchainResolver',
          title:
            "Name lookups return the signed answer through the payer's RPC",
        },
        {
          title: 'Hide Trail and its exchange intermediaries',
          url: DOCS + 'readme/advanced-privacy/',
        },
      ],
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'No contract role reads which account a Safe belongs to.',
    },
    stop: {
      sentiment: 'good',
      text: 'No contract role stands between a Safe and its owner.',
    },
    take: {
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
    see: {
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
    take: NO_TRUSTED_SETUP,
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
    text: 'Share a fresh Safe address for each payment on each chain. A resolver can redirect payments by name. Leave auto-earn off so its relayers cannot move funds into vaults. Label payments by payer.',
  },
  {
    name: 'Spend',
    text: 'Send from one label at a time, to destinations with no public link to you.',
  },
]
