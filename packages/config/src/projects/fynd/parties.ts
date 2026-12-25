import { defineParties, noProofs } from '../../common/parties'

const TYCHO =
  'https://github.com/propeller-heads/tycho/blob/ebd85c227a0ee7a03c387847288e7e35e980ff2d/crates/tycho-execution/contracts/src/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/fynd/verificationSteps-recovery.md'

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
      who: 'PropellerHeads, which hosts swap.fynd.xyz',
      safety: {
        sentiment: 'bad',
        text: 'PropellerHeads can change the page at any visit and ask for an unlimited approval or a swap that pays someone else. MetaMask shows that receiver only in its advanced details. Rabby marks it as a danger and blocks signing until you dismiss the alert.',
        improvement: {
          to: 'good',
          text: 'Publish the source. Put each release on IPFS with a build recipe that gives the same hash.',
        },
        sources: [
          {
            title: 'The page PropellerHeads serves at each visit',
            url: 'https://swap.fynd.xyz/',
            checked: '2026-12-25',
          },
          {
            title: 'A swap can name any receiver',
            url: TYCHO + 'TychoRouterV3.sol#L576-L585',
          },
          {
            title: 'Wallet display of a swap',
            url: VERIFICATION + '#wallet-display',
            checked: '2026-12-25',
          },
        ],
      },
    },
    servers: {
      who: "Fynd's quote server",
      liveness: {
        sentiment: 'warning',
        text: 'Fynd can refuse your wallet or region. You can still build a swap from onchain pool data and send it to the router with your own script.',
        improvement: {
          to: 'good',
          text: "Let the app find and build a route from onchain pool data, without Fynd's servers.",
        },
        sources: [
          {
            title: "Fynd's terms on refused access",
            url: 'https://swap.fynd.xyz/terms#eligibility',
            checked: '2026-12-25',
          },
          {
            title: 'Anyone can call the swap functions',
            url: TYCHO + 'TychoRouterV3.sol#L576-L585',
          },
          {
            title: "Direct WETH to USDC swap without Fynd's server",
            url: VERIFICATION,
            checked: '2026-12-15',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: "Fynd's server names the contract that your wallet lets spend a token without limit. A false address opens your whole balance of it. The app also passes on any transaction the server writes.",

        improvement: {
          to: 'good',
          text: 'Fix the router and Permit2 addresses in the app and read token decimals from Ethereum. Check target, amount, receiver and minimum of each transaction before the wallet opens.',
        },
        sources: [
          {
            title: 'Test with false server answers',
            url: VERIFICATION + '#false-server-answers',
            checked: '2026-12-25',
          },
        ],
      },
    },
    keyholders: {
      who: `${v.pausers} single-key pausers, a ${v.executorSetter} executor multisig and a ${v.feeSetter} fee multisig`,
      liveness: {
        sentiment: 'bad',
        text: `Any of ${v.pausers} pausers can stop all swaps at once. The ${v.executorSetter} multisig can do the same by removing executors, the ${v.feeSetter} multisig by raising the fee. Your tokens stay in your wallet.`,

        improvement: {
          to: 'warning',
          text: 'Let each pause work once and end within 30 days. Delay executor removals, fee increases and new fee calculators by 7 days.',
        },
        sources: [
          {
            title: 'Pause of the router and removal of executors',
            url: TYCHO + 'TychoRouterV3.sol#L1170-L1220',
          },
          {
            title: 'The fee can rise to 100% without delay',
            url: TYCHO + 'FeeCalculator.sol#L386-L398',
          },
          { section: 'permissions', title: 'Holders of these roles' },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: `The ${v.executorSetter} multisig can add code after ${v.executorDelay} that takes what the router may spend. The app limits that to the amount of one swap. A smart account's approval stays open if you cancel.`,

        improvement: {
          to: 'good',
          text: 'Approve and swap in one transaction, or delay new executors by 30 days.',
        },
        sources: [
          {
            title: 'Delay for new executors',
            url: TYCHO + 'Dispatcher.sol#L63',
          },
          {
            title: 'Executors run inside the router',
            url: TYCHO + 'Dispatcher.sol#L156',
          },
          {
            title: 'Amount and expiry of each approval',
            url: VERIFICATION + '#requests-to-the-wallet',
            checked: '2026-12-25',
          },
        ],
      },
    },
    codebreaker: {
      safety: noProofs({ contract: 'TychoRouterV3' }),
    },
  })
}
