// Safe{Wallet} web-v1.117.0 (37ffe790), with a separate wallet displaying raw fields.

import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

const WALLET =
  'https://github.com/safe-global/safe-wallet-monorepo/blob/37ffe790823fb6c4b80cdd89b6126f3fa866f5fa/'

export const safeParties = defineParties({
  scope:
    'Send funds from an Ethereum Safe without modules or guards. The owners use Safe{Wallet} web 1.117.0 and a wallet that shows raw calldata.',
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
      text: 'Safe Labs can change the page at any visit and ask owners to sign a call that gives away the Safe. Raw calldata hides that effect.',
      improvement: {
        to: 'good',
        text: 'Publish the build settings of the IPFS release so that users can rebuild it and check its hash.',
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
      text: 'Owners can collect signatures by link in Eternal Safe for Safe v1.3.0 and v1.4.1, or in localsafe.eth for v1.5.0. Neither app contacts Safe Labs.',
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
      text: 'The gateway supplies every field that owners sign and the summary they read. A substituted call can give away the Safe if enough owners sign it.',
      improvement: {
        to: 'good',
        text: 'Decode every signed field in the app from onchain data alone. Warn when a call could change owners, modules or code, or pay a refund.',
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
    safety: NO_TRUSTED_SETUP,
  },
})
