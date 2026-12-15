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
        text: 'The hosted page can request a different approval. Check the spender and cap in your wallet before signing.',
      },
    },
    servers: {
      stop: {
        sentiment: 'warning',
        text: 'The quote server can refuse listed wallets or restrict tokens by region. The router itself takes calls from anyone.',
      },
      take: {
        sentiment: 'warning',
        text: 'Fynd supplies the spender, amount and swap transaction. Even with approvals checked independently, it can redirect the swap output.',
      },
    },
    keyholders: {
      stop: {
        sentiment: 'warning',
        text: 'Any pauser can halt swaps immediately. The router holds no balance for you between swaps.',
      },
      take: {
        sentiment: 'bad',
        text: `The ${v.executorSetter} multisig can activate a new executor after ${v.executorDelay}. That executor can spend router approvals left by cancelled swaps.`,
      },
    },
    codebreaker: {
      take: NO_TRUSTED_SETUP,
    },
  })
}
