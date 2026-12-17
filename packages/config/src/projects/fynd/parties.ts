// swap.fynd.xyz, 2026-12-15, /_next/static/chunks/1halvvnmqmcc1.js.
// execute() uses order.amount_in. With account code the direct ERC-20
// approval confirms before the swap. Otherwise PermitSingle limits the
// router separately from the token approval to Permit2.

import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

export function fyndParties(v: {
  executorDelay: string
  executorSetter: string
}) {
  return defineParties({
    public: {
      see: {
        sentiment: 'neutral',
        text: 'Swaps are public by design.',
      },
    },
    app: {
      take: {
        sentiment: 'warning',
        text: 'The hosted page can request a different approval. Check the token, spender and amount in your wallet for both approvals and permits.',
      },
    },
    servers: {
      stop: {
        sentiment: 'warning',
        text: 'The quote server can refuse listed wallets or restrict tokens by region. The router itself takes calls from anyone.',
      },
      take: {
        sentiment: 'warning',
        text: 'Fynd supplies the swap transaction. Even if you check the approval, Fynd can redirect the output through the receiver encoded in the swap.',
        sources: [
          {
            title: 'Fynd passes the quoted transaction to the wallet',
            url: 'https://swap.fynd.xyz/_next/static/chunks/1halvvnmqmcc1.js',
            checked: '2026-12-15',
          },
          {
            contract: 'TychoRouterV3',
            title: 'Swap receiver and minimum output',
          },
        ],
      },
    },
    keyholders: {
      stop: {
        sentiment: 'bad',
        text: 'Any pauser can halt swaps immediately. The router holds no balance for you between swaps.',
      },
      take: {
        sentiment: 'bad',
        text: `The ${v.executorSetter} multisig can activate a new executor after ${v.executorDelay}. That executor can spend unused router approvals even if you cancelled the swap.`,
        sources: [
          {
            contract: 'TychoRouterV3',
            title: 'Executor activation and delegatecall',
          },
          { section: 'permissions', title: 'Who can add executors' },
        ],
      },
    },
    codebreaker: {
      take: NO_TRUSTED_SETUP,
    },
  })
}
