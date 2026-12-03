// Prototype of the rosette proposal. Rated by the draft framework for
// swap.fynd.xyz on 2026-12-03, from its served bundle and responses, the
// public Tycho and Fynd repos and discovery. The app's own source is closed.

import { defineParties } from '../../common/parties'

export function fyndParties(v: { executorDelay: string }) {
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
        text: 'Propeller Heads serves the closed app at each visit and can change it at once. A changed page can ask your wallet to sign another permit or swap.',
      },
    },
    servers: {
      stop: {
        sentiment: 'warning',
        text: 'The quote server refuses listed wallets, and some tokens by region. The router itself takes calls from anyone.',
      },
      take: {
        sentiment: 'warning',
        text: 'The quote server builds the whole swap, receiver and minimum output included. Your wallet shows only the router and raw data.',
      },
    },
    keyholders: {
      stop: {
        sentiment: 'warning',
        text: 'A single pauser key can pause the router at once. No funds of yours rest in it.',
      },
      take: {
        sentiment: 'warning',
        text: `A multisig can add an executor after ${v.executorDelay}, which then runs with the router's allowances. That reaches a swap in flight and any allowance left with the router.`,
      },
    },
    codebreaker: {
      take: {
        sentiment: 'good',
        text: 'No trusted setup.',
      },
    },
  })
}
