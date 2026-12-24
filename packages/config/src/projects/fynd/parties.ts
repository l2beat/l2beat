import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

const swapApp = {
  title: 'Quote, approval and swap requests in the hosted app',
  url: 'https://github.com/l2beat/l2beat/blob/5c8ffc8b1a2cd8127d9d2bb1b07e63ab7a32fefb/packages/config/src/projects/fynd/verificationSteps-recovery.md#check-what-fynd-sends-to-the-wallet',
}

export function fyndParties(v: {
  executorDelay: string
  executorSetter: string
  feeSetter: string
  pausers: number
}) {
  return defineParties({
    scope:
      'Swap ERC-20 tokens on Ethereum with swap.fynd.xyz, starting without open approvals.',
    public: {
      privacy: {
        sentiment: 'neutral',
        text: 'Completed swaps publish the tokens, amounts and receiver.',
      },
    },
    app: {
      who: 'Propeller Heads, which hosts swap.fynd.xyz',
      safety: {
        sentiment: 'warning',
        text: 'Propeller Heads can change the page at any visit and redirect your swap or approval. Your wallet asks for each one and shows who may spend how much.',
        improvement: {
          to: 'good',
          text: 'Publish the source. Put each release on IPFS with a build recipe that gives the same hash.',
        },
        sources: [swapApp, { contract: 'Permit2' }],
      },
    },
    servers: {
      who: "Fynd's quote server",
      liveness: {
        sentiment: 'warning',
        text: 'Without a quote from Fynd you can build a swap from onchain pool data and send it to the router with your own script.',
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
        text: 'Fynd writes the transaction you sign and can redirect the output of that swap. The app does not check its receiver or minimum.',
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
      who: `${v.pausers} single-key pausers, a ${v.executorSetter} executor multisig and a ${v.feeSetter} fee multisig`,
      liveness: {
        sentiment: 'bad',
        text: `Any of ${v.pausers} pausers can stop all swaps at once. Your tokens stay in your wallet.`,
        improvement: {
          to: 'warning',
          text: 'Let each pause end by itself. Delay executor removals and new fee calculators by 7 days.',
        },
        sources: [
          { contract: 'TychoRouterV3', title: 'Swap pause checks' },
          { section: 'permissions' },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `The ${v.executorSetter} multisig can add code that spends every open approval to the router after ${v.executorDelay}. Cancelling a swap leaves its approval open.`,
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
