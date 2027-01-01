// Safe{Wallet} web-v1.118.0 (39735386), with a separate wallet displaying raw fields.

import { defineParties, noProofs } from '../../common/parties'

const WALLET =
  'https://github.com/safe-global/safe-wallet-monorepo/blob/397353869a1c698eeace1bf148e4b1dd6c971467/'

export const safeParties = defineParties({
  scope:
    'Send funds from an Ethereum Safe without modules or guards. The owners use Safe{Wallet} web 1.118.0 and a wallet that shows raw calldata.',
  start: { party: 'app', property: 'safety' },
  public: {
    privacy: {
      sentiment: 'neutral',
      text: 'Owners, thresholds and transactions are public by design.',
    },
  },
  app: {
    who: 'Safe Labs, which hosts app.safe.global',
    safety: {
      sentiment: 'bad',
      text: 'Safe Labs can change the page at any visit and ask owners to sign a call that gives away the Safe. A wallet that shows raw calldata does not explain that effect.',
      improvement: {
        to: 'good',
        text: "Publish the build settings of Safe{Wallet}'s IPFS release with a recipe that gives the same hash.",
      },
      sources: [
        {
          title: 'Safe Labs uploads each release to its own storage',
          url: WALLET + '.github/workflows/web-tag-release.yml#L288-L300',
        },
        {
          contract: 'Safe_v1_5_0',
          title: 'A delegatecall can rewrite the Safe',
        },
      ],
    },
  },
  servers: {
    who: "Safe Labs' Client Gateway and transaction service",
    liveness: {
      sentiment: 'good',
      text: "If Safe Labs' services stop, owners can collect signatures by link. Eternal Safe does this for v1.3.0 and v1.4.1, localsafe.eth for v1.5.0. Neither app contacts Safe Labs.",
      sources: [
        {
          title: 'Payments from 2/2 Safes without Safe Labs',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/safe/verificationSteps-recovery.md',
          checked: '2026-12-24',
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: "When an owner signs a proposed transaction, Safe Labs' gateway supplies every field and the summary they read. A substituted call can give away the Safe if enough owners sign it.",
      improvement: {
        to: 'good',
        text: "Read owners, nonce, tokens and decimals through the user's RPC and decode every signed field in the app. Refuse a proposal without a valid signature of another owner.",
      },
      sources: [
        {
          title: 'The app builds the signed transaction from gateway data',
          url: WALLET + 'apps/web/src/services/tx/extractTxInfo.ts#L12-L57',
        },
        {
          title: 'The delegatecall warning trusts a flag from the gateway',
          url:
            WALLET +
            'apps/web/src/components/transactions/Warning/index.tsx#L54-L86',
        },
        {
          title: "The review screen shows the gateway's description",
          url:
            WALLET +
            'apps/web/src/components/tx/confirmation-views/index.tsx#L134-L186',
        },
      ],
    },
  },
  keyholders: {
    who: 'None. A Safe obeys only its own owners.',
    liveness: {
      sentiment: 'good',
      text: 'No administrator can pause a Safe. Once enough owners sign, anyone can submit the transaction.',
      sources: [
        { contract: 'GnosisSafe' },
        { contract: 'Safe_v1_4_1' },
        { contract: 'Safe_v1_5_0' },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'No key can change the contracts. Only the owners can replace the code of their Safe or add a module that spends from it.',
      sources: [
        { contract: 'GnosisSafe' },
        { contract: 'Safe_v1_4_1' },
        { contract: 'Safe_v1_5_0' },
      ],
    },
  },
  codebreaker: {
    safety: noProofs({ contract: 'Safe_v1_5_0' }),
  },
})
