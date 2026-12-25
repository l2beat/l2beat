// Reviewed path:
// stake.lido.fi at ethereum-staking-widget 0.172.0 (commit 33ff8328), read in
// source. The page is hosted and a separate wallet holds the keys. The
// keyholder cells restate the liquid staking risks of this project.

import { defineParties, noProofs } from '../../common/parties'

const WIDGET =
  'https://github.com/lidofinance/ethereum-staking-widget/blob/33ff8328c4de5da3c7f11b3864cba6a86770ecd4/'
const SDK =
  'https://github.com/lidofinance/lido-ethereum-sdk/blob/b18995fc43483234fb17cfb3212e4daea67300e4/packages/sdk/src/'

const CORE =
  'https://github.com/lidofinance/core/blob/7f496389d66dd66cdb1c3bff7a13b092aa724729/'
const DUAL_GOVERNANCE =
  'https://github.com/lidofinance/dual-governance/blob/ba9dfc9213ec888993937a699e2a587a0082720f/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/lido/verificationSteps-recovery.md'

export function lidoParties(v: {
  objectionPercent: number
  upgradeDays: number
  emergencyUpgradeDays: number
  rageQuitPercent: number
  oracleQuorum: number
  oracleMembers: number
  pauseDays: number
  circuitBreakerCommittee: string
  resealCommittee: string
}) {
  return defineParties({
    scope:
      'Stake ETH and redeem stETH through the Ethereum withdrawal queue with stake.lido.fi.',
    public: {
      privacy: {
        sentiment: 'neutral',
        text: 'Stake amounts, withdrawal requests and claims are public.',
      },
    },
    app: {
      who: 'Lido, which hosts stake.lido.fi',
      safety: {
        sentiment: 'bad',
        text: 'Lido can change the page at any visit and ask for an unlimited approval or a withdrawal that pays someone else. The second goes to the real queue contract. MetaMask and Rabby show its recipient only in the call details.',
        improvement: {
          to: 'good',
          text: 'Publish the build settings. Put each release on IPFS with a build recipe that gives the same hash.',
        },
        sources: [
          {
            title: 'The page Lido serves at each visit',
            url: 'https://stake.lido.fi/',
            checked: '2026-12-25',
          },
          {
            title: 'A withdrawal request can name any owner',
            url: CORE + 'contracts/0.8.9/WithdrawalQueue.sol#L119-L136',
          },
          {
            title: 'Wallet display of a withdrawal',
            url: VERIFICATION + '#wallet-display',
            checked: '2026-12-25',
          },
        ],
      },
    },
    servers: {
      who: "Lido's address screening and RPC endpoint",
      liveness: {
        sentiment: 'warning',
        text: 'Lido can refuse your address. The Rabby wallet can still request and claim withdrawals, but its own server screens addresses too. If both refuse, you call the contracts yourself.',
        improvement: {
          to: 'good',
          text: "Publish a release that skips the address check and accepts the user's own RPC.",
        },
        sources: [
          {
            title: 'A refused address stops the transaction',
            url: WIDGET + 'modules/web3/tx-flow/run-tx-flow.ts#L213',
          },
          {
            title: 'Staking and withdrawing in Rabby',
            url: VERIFICATION + '#withdrawal-in-rabby',
            checked: '2026-12-25',
          },
          {
            title: 'Claim, stake and withdrawal by contract call',
            url: VERIFICATION + '#claim-an-existing-request',
            checked: '2026-12-25',
          },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: "The page fixes recipient and amount. Without a browser wallet, Lido's RPC endpoint also sets the network fee and can make you overpay by more than your stake. Your wallet shows the fee.",
        improvement: {
          to: 'good',
          text: 'Let the wallet choose the network fee.',
        },
        sources: [
          {
            title: 'Effect of a false network fee',
            url: VERIFICATION + '#false-network-fee',
            checked: '2026-12-25',
          },
          {
            title: 'The withdrawal request names your own address',
            url: SDK + 'withdraw/request/request.ts#L223-L297',
          },
          {
            title: 'A wrong contract address stops the app',
            url: SDK + 'core/core.ts#L479-L509',
          },
        ],
      },
    },
    keyholders: {
      who: `${v.oracleMembers} oracle members, LDO voters, the Circuit Breaker and Reseal committees`,
      liveness: {
        sentiment: 'bad',
        text: `Without ${v.oracleQuorum} of ${v.oracleMembers} oracle members no withdrawal finalizes. The Circuit Breaker Committee (${v.circuitBreakerCommittee}) can stop new requests and finalization once for ${v.pauseDays} days. While ${v.objectionPercent}% of stETH objects to a proposal, the Reseal Committee (${v.resealCommittee}) can make that pause permanent.`,

        improvement: {
          to: 'warning',
          text: 'Let withdrawals finalize without the oracle committee. Let each pause work once and end within 30 days. Give each holder 7 days beyond the queue and any pause to leave before a vote takes effect.',
        },
        sources: [
          {
            title: 'Oracle members and quorum',
            url: 'https://etherscan.io/address/0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288#readContract',
            checked: '2026-12-25',
          },
          {
            title: 'Pause, committees and objection threshold',
            url: VERIFICATION + '#pause-of-the-queue',
            checked: '2026-12-25',
          },
          {
            title: 'Rule for a permanent pause',
            url: DUAL_GOVERNANCE + 'contracts/DualGovernance.sol#L521-L531',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `LDO voters can upgrade the contracts that hold the ETH ${v.upgradeDays} days after calling a vote, or ${v.emergencyUpgradeDays} in emergency mode. Withdrawals finalized on 24 December 2026 had waited 16.7 days. Holders of ${v.rageQuitPercent}% of all stETH can force a group exit first.`,

        improvement: {
          to: 'warning',
          text: 'Give each holder 7 days beyond the queue to leave before any vote takes effect. Check every balance report against a proof from Ethereum.',
        },
        sources: [
          {
            title: 'Length of the vote and the delays after it',
            url: VERIFICATION + '#time-before-an-upgrade',
            checked: '2026-12-25',
          },
          {
            title: 'Group exit threshold',
            url: 'https://etherscan.io/address/0xa1692Af6FDfdD1030E4E9c4Bc429986FA64CB5EF#readContract',
            checked: '2026-12-25',
          },
          {
            title: 'Waiting time of the queue',
            url: VERIFICATION + '#waiting-time-of-the-queue',
            checked: '2026-12-25',
          },
        ],
      },
    },
    codebreaker: {
      safety: noProofs({ contract: 'WithdrawalQueueERC721' }),
    },
  })
}
