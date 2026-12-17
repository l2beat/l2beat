// Safe{Wallet} web-v1.110.0 (59e5ff41), with a separate wallet displaying raw fields.

import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

export const safeParties = defineParties({
  public: {
    see: {
      sentiment: 'neutral',
      text: 'Owners, thresholds and transactions are public by design.',
    },
  },
  app: {
    take: {
      sentiment: 'bad',
      text: 'A changed Safe{Wallet} page can ask owners to sign away control. A separate wallet showing only raw calldata leaves that effect hidden.',
    },
  },
  servers: {
    stop: {
      sentiment: 'warning',
      text: 'Safe’s Client Gateway loads the account and collects signatures. Without it, owners can collect signatures offline and submit directly to the Safe contract.',
    },
    take: {
      sentiment: 'bad',
      text: 'The gateway supplies both the proposal and its decoded summary. A substituted call can transfer control if enough owners sign it.',
      sources: [
        {
          title: 'Safe{Wallet} rebuilds the proposal from gateway data',
          url: 'https://github.com/safe-global/safe-wallet-monorepo/blob/59e5ff41/apps/web/src/services/tx/extractTxInfo.ts',
        },
      ],
    },
  },
  keyholders: {
    stop: {
      sentiment: 'good',
      text: 'No contract role stands between an account and its owners.',
    },
    take: {
      sentiment: 'good',
      text: 'The standard Safe has no external admin. Owners choose whether to give modules authority over the account.',
    },
  },
  codebreaker: {
    take: NO_TRUSTED_SETUP,
  },
})
