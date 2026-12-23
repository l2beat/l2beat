import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

const swapApp = {
  title: 'Quote, approval and swap requests in the hosted app',
  url: 'https://github.com/l2beat/l2beat/blob/5c8ffc8b1a2cd8127d9d2bb1b07e63ab7a32fefb/packages/config/src/projects/fynd/verificationSteps-recovery.md#check-what-fynd-sends-to-the-wallet',
}

export function fyndParties(v: {
  executorDelay: string
  executorSetter: string
}) {
  return defineParties({
    scope:
      'Swap ERC-20 tokens through TychoRouterV3 on Ethereum using swap.fynd.xyz. Start without router allowances. Your wallet independently displays the target, token, spender and amount.',
    public: {
      privacy: {
        sentiment: 'neutral',
        text: 'Completed swaps publish the tokens, amounts and receiver.',
      },
    },
    app: {
      safety: {
        sentiment: 'warning',
        text: 'The page can request a different spender or amount. Check both the token approval and any Permit2 signature before signing.',
        improvement: {
          to: 'good',
          text: "Publish the app's source and a release that users can rebuild and load by its hash.",
        },
        sources: [swapApp, { contract: 'Permit2' }],
      },
    },
    servers: {
      liveness: {
        sentiment: 'warning',
        text: 'If Fynd refuses a quote, you can build a swap from onchain pool data. You must choose an executor and set the minimum output.',
        improvement: {
          to: 'good',
          text: "Let the app find and build a route from onchain pool data, without Fynd's servers.",
        },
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
      safety: {
        sentiment: 'warning',
        text: 'Fynd can redirect your swap proceeds. The app checks the quoted minimum after waiting for signers. It does not check the receiver or minimum encoded in the transaction.',
        improvement: {
          to: 'good',
          text: 'Let the app check the receiver and minimum encoded in the transaction before the wallet opens.',
        },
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
      liveness: {
        sentiment: 'bad',
        text: 'Any pauser can halt swaps immediately. You keep tokens in your wallet, but unused approvals remain active.',
        improvement: {
          to: 'warning',
          text: 'Let a pause expire without renewal. Announce executor removals and new fee calculators 7 days ahead.',
        },
        sources: [
          { contract: 'TychoRouterV3', title: 'Swap pause checks' },
          { section: 'permissions' },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `The ${v.executorSetter} multisig can add an executor that spends unused router allowances after ${v.executorDelay}. Cancelling the swap leaves a confirmed direct approval in place.`,
        improvement: {
          to: 'warning',
          text: 'Approve and swap in one transaction, or delay new executors by 7 days.',
        },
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
      safety: NO_TRUSTED_SETUP,
    },
  })
}
