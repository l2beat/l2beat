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
      'Swap ERC-20 tokens through TychoRouterV3 on Ethereum using swap.fynd.xyz. Start without router allowances. Your wallet independently displays the target, token, spender and amount.',
    public: {
      see: {
        sentiment: 'neutral',
        text: 'Completed swaps publish the tokens, amounts and receiver.',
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
        text: 'If Fynd refuses a quote, you can build a swap from onchain pool data. You must choose an executor and set the minimum output.',
        sources: [
          { contract: 'TychoRouterV3', title: 'Public swap functions' },
          {
            title: 'Direct WETH to USDC swap without Fynd’s server',
            url: 'https://github.com/l2beat/l2beat/blob/7687fc0bf651ce8ec9ab8362077e9f412bf7c164/packages/config/src/projects/fynd/verificationSteps-recovery.md',
          },
          {
            title: 'Fynd routing server',
            url: 'https://github.com/propeller-heads/fynd/tree/21bb963d6015304cc70ce413172c9849a820f88d',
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
