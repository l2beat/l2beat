// swap.fynd.xyz, 2026-12-15, /_next/static/chunks/1halvvnmqmcc1.js.
// execute() uses order.amount_in. With account code the direct ERC-20
// approval confirms before the swap. Otherwise PermitSingle limits the
// router separately from the token approval to Permit2.

import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

const swapApp = {
  title: 'Quote, approval and swap requests in the hosted app',
  url: 'https://swap.fynd.xyz/_next/static/chunks/1halvvnmqmcc1.js',
  checked: '2026-12-15',
}

export function fyndParties(v: {
  executorDelay: string
  executorSetter: string
}) {
  return defineParties({
    scope:
      'Swap ERC-20 tokens on Ethereum through swap.fynd.xyz. We assume your wallet shows the target, token, spender and amount independently. We assume you start without outstanding router allowances.',
    public: {
      see: {
        sentiment: 'neutral',
        text: 'Swaps are public. The server also receives your address and trade terms for quotes you decline.',
      },
    },
    app: {
      take: {
        sentiment: 'warning',
        text: 'The page can request a different spender or amount. Check both the token approval and any Permit2 signature before signing.',
        sources: [swapApp, { contract: 'Permit2' }],
      },
    },
    servers: {
      stop: {
        sentiment: 'warning',
        text: 'If Fynd refuses a quote, you can read pool prices and build a router call yourself. You must set your own minimum output.',
        sources: [
          { contract: 'TychoRouterV3', title: 'Public swap functions' },
          {
            title: 'Fynd routing server',
            url: 'https://github.com/propeller-heads/fynd/tree/21bb963d',
          },
        ],
      },
      take: {
        sentiment: 'warning',
        text: 'Fynd supplies the receiver and minimum output in the transaction. Checking the approval alone cannot prevent Fynd from redirecting the output.',
        sources: [
          swapApp,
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
        text: 'Any pauser can halt swaps immediately. You keep tokens in your wallet, but unused approvals remain active.',
        sources: [
          { contract: 'TychoRouterV3', title: 'Swap pause checks' },
          { section: 'permissions' },
        ],
      },
      take: {
        sentiment: 'bad',
        text: `The ${v.executorSetter} multisig can add an executor that spends unused router allowances after ${v.executorDelay}. Cancelling the swap leaves a confirmed direct approval in place.`,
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
