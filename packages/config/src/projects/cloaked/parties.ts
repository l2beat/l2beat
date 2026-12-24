import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'
import type { PrivacyAdviceStep } from '../../types'

const STEALTH =
  'https://github.com/cloakedxyz/clkd-stealth/blob/9eb359efdd4ea31f5504bf81e57dcfe6f966dc14/src/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/cloaked/'

const RELEASE = {
  to: 'good',
  text: 'Publish the source and a release that users can rebuild and load by its hash. Let the passkey or the backup file unlock that copy.',
} as const

const CROWD = {
  to: 'good',
  text: 'Let each account claim one public token at an address of its own. Reach 1,000 claims.',
} as const

const FEE_PAYERS = {
  title: '3,029 addresses paid the fee Safe on Ethereum by 23 December 2026',
  url: VERIFICATION + 'verificationSteps-anonymity.md',
  checked: '2026-12-24',
}

const RECOVERY = {
  title: 'Deriving and spending from an address that Cloaked never issued',
  url: VERIFICATION + 'verificationSteps-recovery.md',
  checked: '2026-12-24',
}

export const cloakedParties = defineParties({
  scope:
    'Sign up with a passkey, receive a payment at a fresh Ethereum address and spend it in the web app. The ratings exclude names, payment links, swaps and Incognito.',
  public: {
    privacy: {
      sentiment: 'warning',
      text: 'Any account behind about 3,000 fee-paying addresses could own yours. One account can have many of them. Shared payments tie them to at most 1,700 owners.',
      improvement: CROWD,
      sources: [
        FEE_PAYERS,
        {
          title: 'Each address comes from a secret that stays offchain',
          url: STEALTH + 'shared/deriveDeterministicEphemeralKey.ts#L35-L68',
        },
      ],
    },
  },
  app: {
    who: 'Cloaked, which hosts the web app and its signing vault',
    privacy: {
      sentiment: 'bad',
      text: 'Cloaked can change the page at any visit and read your viewing key.',
      improvement: RELEASE,
      sources: [{ section: 'reference-app', title: 'Hosted app and vault' }],
    },
    safety: {
      sentiment: 'bad',
      text: 'A changed page can copy your spending key when you unlock the vault.',
      improvement: RELEASE,
      sources: [
        { section: 'reference-app', title: 'Hosted app and vault' },
        {
          title: 'The passkey output becomes the spending key',
          url: STEALTH + 'client/genKeys.ts#L7-L67',
        },
      ],
    },
  },
  servers: {
    who: "Cloaked's API, indexer and relayer",
    privacy: {
      sentiment: 'bad',
      text: "Cloaked's server holds your viewing key and creates every address.",
      improvement: {
        to: 'good',
        text: "Create addresses and find payments on the device with a new viewing key that never leaves it. Read the chain and send payments through the user's own RPC or a built-in IP-hiding route.",
      },
      sources: [
        {
          title: 'Viewing key and public spending key shared with the server',
          url: STEALTH + 'client/deriveServerBoundKeys.ts#L16-L53',
        },
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: "Cloaked's server numbers your addresses. It can pick a number you would never find and lock the funds there. The open recovery tool derives all ordinary addresses and their keys without Cloaked.",
      improvement: {
        to: 'warning',
        text: 'Let the vault refuse address numbers far above the last one used.',
      },
      sources: [
        {
          title: 'Addresses at numbers that no search reaches',
          url:
            VERIFICATION +
            'verificationSteps-recovery.md#check-how-high-an-address-number-can-go',
          checked: '2026-12-24',
        },
        RECOVERY,
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'The vault signs only the recipient and amount you entered. Cloaked can report a send as failed and still execute it next to your second try.',
      improvement: {
        to: 'good',
        text: 'Give each signed send a short expiry. Let a second try cancel the first.',
      },
      sources: [
        {
          title: 'The vault rejects a substituted address',
          url:
            VERIFICATION +
            'verificationSteps-recovery.md#check-a-substituted-address',
          checked: '2026-12-24',
        },
        {
          title: 'Signing vault v24',
          url: 'https://auth.clkd.xyz/v24/vault.html',
          checked: '2026-12-24',
        },
      ],
    },
  },
  keyholders: {
    who: 'Two single keys that control Cloaked names',
    privacy: {
      sentiment: 'good',
      text: 'The two keys only decide how names resolve. A payer who has your address looks up no name.',
      sources: [{ contract: 'OffchainResolver' }],
    },
    liveness: {
      sentiment: 'good',
      text: 'Your address is a plain account. None of Cloaked’s keys can block it.',
      sources: [
        {
          title: 'The spending key and a shared secret give the address key',
          url: STEALTH + 'client/genStealthPrivateKey.ts#L17-L34',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'Only a key derived from your spending key controls the address. The two keys can redirect payments sent to your name.',
      sources: [
        {
          title: 'The address is built from the recipient’s public key',
          url: STEALTH + 'shared/genStealthAddress.ts#L17-L58',
        },
        { contract: 'OffchainResolver' },
      ],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'warning',
      text: 'Breaking elliptic curves links none of a passkey account’s addresses. The chain holds no announcements. The number of accounts to hide among stays unknown.',
      improvement: CROWD,
      sources: [
        {
          title: 'Two passkey outputs give the spending and viewing keys',
          url: STEALTH + 'client/genKeys.ts#L7-L67',
        },
        {
          title: 'A hashed secret separates each address key',
          url: STEALTH + 'client/genStealthPrivateKey.ts#L17-L34',
        },
        FEE_PAYERS,
      ],
    },
    safety: NO_TRUSTED_SETUP,
  },
})

export const cloakedAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Sign up',
    text: "Create your account with a passkey. Download the backup file, since the passkey works only on Cloaked's domain. Link no ENS name of yours.",
  },
  {
    name: 'Receive',
    text: 'Create a fresh address for each payment. Click "Verify this address is controlled by your Cloaked wallet" and share it only if it passes. Cloaked chooses the address behind a name or a payment link.',
  },
  {
    name: 'Spend',
    text: 'Pick one address at a time in Advanced Control. Send to an address with no public link to you, since Cloaked resolves names for you. Space out related payments and avoid distinctive amounts.',
  },
]
