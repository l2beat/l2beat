// Safe{Wallet} web-v1.110.0 (59e5ff41), with a separate wallet displaying raw fields.

import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

export const safeParties = defineParties({
  scope:
    'Send funds from an Ethereum Safe with no extra modules or guards. Owners use Safe{Wallet} web 1.110.0 and a wallet that displays raw calldata.',
  public: {
    privacy: {
      sentiment: 'neutral',
      text: 'Owners, thresholds and transactions are public by design.',
    },
  },
  app: {
    safety: {
      sentiment: 'bad',
      text: 'A changed page can ask owners to sign a call that transfers control of the Safe. Raw calldata hides that effect.',
      improvement: {
        to: 'good',
        text: 'Publish the build settings, so anyone can rebuild the release pinned on IPFS.',
      },
      sources: [
        {
          title: 'Safe transaction hashes computed in the browser',
          url: 'https://github.com/safe-global/safe-wallet-monorepo/blob/59e5ff4115989627bc2492a9172a200daa311293/packages/utils/src/utils/safe-hashes.ts',
        },
        { contract: 'Safe_v1_5_0', title: 'Execution by delegatecall' },
      ],
    },
  },
  servers: {
    liveness: {
      sentiment: 'warning',
      text: 'Without the Client Gateway, owners can collect signatures offline. Anyone can submit the signed transaction to the Safe.',
      improvement: {
        to: 'good',
        text: 'Let owners collect signatures in the app without the Client Gateway.',
      },
      sources: [
        {
          contract: 'Safe_v1_5_0',
          title: 'execTransaction and signature checks',
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: 'The gateway supplies both the proposal and its decoded summary. A substituted call can transfer control if enough owners sign it.',
      improvement: {
        to: 'good',
        text: 'Decode each proposal from its raw data in the app, and warn when it could change owners, modules or code.',
      },
      sources: [
        {
          title: 'Safe{Wallet} rebuilds the proposal from gateway data',
          url: 'https://github.com/safe-global/safe-wallet-monorepo/blob/59e5ff4115989627bc2492a9172a200daa311293/apps/web/src/services/tx/extractTxInfo.ts',
        },
      ],
    },
  },
  keyholders: {
    liveness: {
      sentiment: 'good',
      text: 'Once enough owners sign, anyone can submit the transaction. No administrator can pause the Safe.',
      sources: [
        { contract: 'GnosisSafe' },
        { contract: 'Safe_v1_4_1' },
        { contract: 'Safe_v1_5_0' },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'Only the owners can grant a module authority over this account.',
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
