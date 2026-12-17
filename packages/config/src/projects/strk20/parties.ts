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
const POOL =
  'https://voyager.online/contract/0x040337b1af3c663e86e333bab5a4b28da8d4652a15a69beee2b677776ffe812a'

export const strk20Parties = defineParties({
  public: {
    see: {
      sentiment: 'warning',
      text: 'Every token except STRK has fewer than 1,000 depositors to hide among.',
      sources: [
        { title: 'PrivacyPool contract on Voyager', url: POOL },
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
    see: {
      sentiment: 'good',
      text: 'Loading the verified Bramble release unpacked prevents automatic updates from gaining access to your viewing keys.',
      sources: [
        { title: 'Bramble build instructions', url: BRAMBLE + 'BUILDING.md' },
      ],
    },
    take: {
      sentiment: 'good',
      text: 'The code handling your account key changes only when you install a new release.',
      sources: [
        {
          title: 'Bramble release archive',
          url: 'https://github.com/starknet-innovation/bramble/releases/tag/v0.10.13',
        },
      ],
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: 'Bramble sends your viewing key to the gateway by default. Even with local discovery, a screened deposit gives it to the prover.',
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
    stop: {
      sentiment: 'bad',
      text: 'You can run discovery and proving yourself. Deposits from Starknet addresses still require a prover with screening credentials.',
    },
    take: {
      sentiment: 'good',
      text: 'The account signs only calls the app built, and the app rebuilds the paymaster data before signing.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'bad',
      text: 'The auditor key decrypts every escrowed viewing key, and the governance multisig can replace it at once.',
      sources: [
        {
          title: 'Viewing key escrowed to the auditor key onchain',
          url: SNP + 'packages/privacy/src/objects.cairo#L43-L53',
        },
      ],
    },
    stop: {
      sentiment: 'bad',
      text: 'The screener can refuse deposits from Starknet addresses. StarkWare’s sequencer can exclude any pool transaction. Users cannot force inclusion.',
      sources: [
        {
          title: 'Deposits require a screening attestation',
          url: SNP + 'packages/privacy/src/interface.cairo#L530-L545',
        },
      ],
    },
    take: {
      sentiment: 'bad',
      text: 'Only StarkWare’s sequencer checks proofs and includes withdrawals. If it stops, nobody can exit. The governance multisig can upgrade the pool immediately.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'An elliptic-curve break recovers each viewing key directly from the public key stored beside the account, revealing its history.',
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
    take: NO_TRUSTED_SETUP,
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
