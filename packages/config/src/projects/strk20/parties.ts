import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const SNP =
  'https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/'
const SDK =
  'https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/sdk/src/'
const BRAMBLE =
  'https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/'
const WALLET_API =
  'https://github.com/starknet-io/types-js/blob/0b483f51f4bc33c7253b209a25136d9d6ec1bc41/src/wallet-api/methods.ts'

export const strk20Parties = defineParties({
  scope:
    'Deposit STRK or USDC from a Starknet address, pay an existing contact and withdraw on Starknet.',
  public: {
    privacy: {
      sentiment: 'warning',
      text: 'By 19 December 2026, 1,053 addresses had deposited USDC. Excluding addresses that received at least 90% back leaves 575 for USDC and 1,985 for STRK.',
      improvement: {
        to: 'good',
        text: 'Reach 1,000 depositors of USDC who keep their funds in the pool.',
      },
      sources: [
        {
          title:
            'Deposits and withdrawals through Starknet block 19,750,999 on 19 December 2026',
          url: 'https://github.com/l2beat/l2beat/blob/9d81f76585eb506d4e54e677e5faf84f6625694a/packages/config/src/projects/strk20/verificationSteps-anonymity.md',
        },
        {
          title: 'Channel opening carries the recipient address',
          url: SNP + 'packages/privacy/src/actions.cairo#L329-L334',
        },
        {
          title:
            'Deposit and withdrawal events carry address, token and amount',
          url: SNP + 'packages/privacy/src/events.cairo#L17-L40',
        },
      ],
    },
  },
  app: {
    privacy: {
      sentiment: 'good',
      text: 'The verified, unpacked Bramble release keeps automatic updates off. A store update could read your viewing keys.',
      sources: [
        { title: 'Bramble build instructions', url: BRAMBLE + 'BUILDING.md' },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'Loading the verified extension unpacked prevents automatic replacement of the code handling your account key.',
      sources: [
        { section: 'reference-app', title: 'Reference app and build details' },
        {
          title: 'Bramble release archive',
          url: 'https://github.com/starknet-innovation/bramble/releases/tag/v0.10.13',
          checked: '2026-12-19',
        },
      ],
    },
  },
  servers: {
    privacy: {
      sentiment: 'bad',
      text: 'Bramble sends your viewing key to the gateway by default. Even with local discovery, a screened deposit gives it to the prover.',
      improvement: {
        to: 'warning',
        text: 'Discover notes and prove payments on the device by default, and screen deposits without giving the prover the viewing key.',
      },
      sources: [
        {
          title: "Default routes go through the operator's gateway",
          url: BRAMBLE + 'packages/features/privacy/src/config.ts#L17-L19',
        },
        {
          title: 'Token prices come from CoinGecko',
          url:
            BRAMBLE +
            'packages/features/portfolio/src/tokens/prices-feed.ts#L22',
        },
        {
          title: "Default routes go through the operator's gateway",
          url: BRAMBLE + 'packages/features/privacy/src/config.ts#L106-L123',
        },
        {
          title: 'Proving request carries the viewing key',
          url: SDK + 'internal/proof-invocation-factory.ts#L132-L136',
        },
        {
          title: 'The wallet API hands the connected account to the app',
          url: WALLET_API + '#L42-L51',
        },
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: 'You can run discovery and proving locally. Depositing from Starknet still requires a credentialed prover to obtain the screening signature.',
      improvement: {
        to: 'warning',
        text: 'Give the screening signature to users who prove their own deposits.',
      },
      sources: [
        {
          title: 'Prover configuration',
          url: BRAMBLE + 'packages/features/privacy/src/config.ts#L106-L123',
        },
        {
          title: 'How the prover authenticates screening requests',
          url: SNP + 'proof-interceptor/src/screening-interceptor.ts#L184-L236',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'Bramble checks the paymaster’s reply against the calls it built. The proof checks the account signature before sending actions to the pool.',
      sources: [
        {
          title: 'Signature required before emitting actions',
          url: SNP + 'packages/privacy/src/privacy.cairo#L197-L213',
        },
        {
          title: 'Account validation and CallSet hash',
          url: SNP + 'packages/privacy/src/utils.cairo#L385-L419',
        },
        {
          title: 'Pool verifies the proven actions',
          url: SNP + 'packages/privacy/src/privacy.cairo#L784-L801',
        },
        {
          title: 'Approval hash comparison',
          url:
            BRAMBLE +
            'packages/features/privacy/src/paymaster/paymaster-typed-data.ts#L97-L150',
        },
      ],
    },
  },
  keyholders: {
    privacy: {
      sentiment: 'bad',
      text: 'The auditor key decrypts every escrowed viewing key, and the governance multisig can replace it at once.',
      improvement: {
        to: 'warning',
        text: 'Stop escrowing viewing keys to the auditor, and delay pool upgrades by 7 days, once Starknet lets users force transactions.',
      },
      sources: [
        {
          title: 'Viewing key escrowed to the auditor key onchain',
          url: SNP + 'packages/privacy/src/objects.cairo#L43-L53',
        },
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: 'The screener can refuse deposits from Starknet addresses. StarkWare can omit your transaction. Starknet’s Security Council can intervene but has no deadline.',
      improvement: {
        to: 'warning',
        text: "Drop the screener's veto, delay pool upgrades by 7 days and let pauses expire, once Starknet lets users force transactions.",
      },
      sources: [
        {
          title: 'Deposits require a fresh screening attestation',
          url: SNP + 'packages/privacy/src/privacy.cairo#L858-L943',
        },
        {
          title: 'Starknet inclusion and recovery',
          url: 'https://ethbeat.org/layer2s/projects/starknet#force-transactions',
          checked: '2026-12-19',
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: 'You cannot force Starknet to include a withdrawal. The governance multisig can upgrade the pool immediately.',
      improvement: {
        to: 'warning',
        text: 'Delay pool upgrades by 7 days, once Starknet lets users force transactions.',
      },
      sources: [
        { section: 'upgrades-and-governance' },
        {
          title: 'Starknet inclusion and recovery',
          url: 'https://ethbeat.org/layer2s/projects/starknet#force-transactions',
          checked: '2026-12-19',
        },
      ],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'bad',
      text: 'An elliptic-curve break recovers each viewing key directly from the public key stored beside the account, revealing its history.',
      improvement: {
        to: 'warning',
        text: 'Use a post-quantum key exchange for notes and everything encrypted to the auditor. Derive viewing keys independently of the account key.',
      },
      sources: [
        {
          title: 'A viewing public key is stored for each user address',
          url: SNP + 'packages/privacy/src/privacy.cairo#L315-L357',
        },
        {
          title:
            "The channel key is encrypted to the recipient's viewing public key",
          url: SNP + 'packages/privacy/src/utils.cairo#L187-L200',
        },
        {
          title: 'Channel keys and outgoing channels hash the viewing key',
          url: SNP + 'packages/privacy/src/hashes.cairo#L119-L148',
        },
        {
          title: 'Nullifiers hash the owner viewing key',
          url: SNP + 'packages/privacy/src/hashes.cairo#L229-L236',
        },
      ],
    },
    safety: NO_TRUSTED_SETUP,
  },
})

export const strk20Advice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `Check the [release zip](https://github.com/starknet-innovation/bramble/releases/tag/v0.10.13) against the listed hash. Extract it and load it unpacked before creating your account. ${A.ipHidingRoute('Bramble')}`,

    outside: true,
  },
  {
    name: 'Deposit',
    text: 'Hold STRK or USDC. Deposit in its own transaction, and pay a new contact only afterwards.',
  },
  {
    name: 'Pay',
    text: 'Submit every private action through a paymaster. Treat the first payment to a new contact, and any DeFi action, as public.',
  },
  {
    name: 'Wait',
    text: A.wait,

    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Withdraw amounts that match no deposit. ${A.freshAddress}`,
  },
]
