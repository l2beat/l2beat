// Reviewed path:
// stake.lido.fi at ethereum-staking-widget 0.168.0 (commit 51d9629f), read in
// source. The page is hosted and a separate wallet holds the keys. The
// keyholder cells restate the liquid staking risks of this project.

import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

const WIDGET =
  'https://github.com/lidofinance/ethereum-staking-widget/blob/51d9629fa27e4c2d44bff466611bab8d0652bab5/'
const SDK =
  'https://github.com/lidofinance/lido-ethereum-sdk/blob/b18995fc43483234fb17cfb3212e4daea67300e4/packages/sdk/src/'

export function lidoParties(v: {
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
        sentiment: 'warning',
        text: 'Lido can change the page at any visit and redirect a payment or an approval. Your wallet asks for each one and shows the address.',
        improvement: {
          to: 'good',
          text: 'Publish the build settings. Put each release on IPFS with a build recipe that gives the same hash.',
        },
        sources: [
          {
            title: 'The widget supplies the staking and withdrawal addresses',
            url: WIDGET + 'modules/web3/web3-provider/lido-sdk.tsx#L45-L62',
          },
          {
            contract: 'WithdrawalQueueERC721',
            title: 'Withdrawal requests and claims',
          },
        ],
      },
    },
    servers: {
      who: "Lido's address screening and RPC endpoint",
      liveness: {
        sentiment: 'warning',
        text: 'Lido can refuse your address. You can still stake, request a withdrawal and claim it by calling the contracts yourself.',
        improvement: {
          to: 'good',
          text: "Publish a release that skips the address check and accepts the user's own RPC.",
        },
        sources: [
          {
            title: 'Address screening and the local fallback list',
            url: WIDGET + 'providers/address-validation-provider.tsx#L188-L224',
          },
          {
            title: 'Direct staking, queue entry and claim on an Ethereum fork',
            url: 'https://github.com/l2beat/l2beat/blob/7687fc0bf651ce8ec9ab8362077e9f412bf7c164/packages/config/src/projects/lido/verificationSteps-recovery.md',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'The page builds every transaction itself. No server can change the recipient or the amount.',
        sources: [
          {
            title: 'Stake amount and referral',
            url: SDK + 'stake/stake.ts#L227-L254',
          },
          {
            title: 'Withdrawal amount and recipient',
            url: SDK + 'withdraw/request/request.ts#L192-L219',
          },
        ],
      },
    },
    keyholders: {
      who: `${v.oracleMembers} oracle members, LDO voters, the Circuit Breaker and Reseal committees`,
      liveness: {
        sentiment: 'bad',
        text: `Without ${v.oracleQuorum} of ${v.oracleMembers} oracle members no withdrawal finalizes. The Circuit Breaker Committee (${v.circuitBreakerCommittee}) can pause withdrawals once for ${v.pauseDays} days. Outside normal governance the Reseal Committee (${v.resealCommittee}) can extend that pause without end.`,
        improvement: {
          to: 'warning',
          text: 'Let withdrawals finalize without the oracle committee. Cap how long the Reseal Committee can extend a pause. Give each holder 7 days beyond the queue to leave before an upgrade.',
        },
        sources: [
          { contract: 'AccountingOracle' },
          { section: 'permissions', title: 'Who can pause withdrawals' },
          {
            contract: 'ResealManager',
            title: 'Extension of an existing pause',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `LDO voters can upgrade the contracts that hold the ETH after ${v.upgradeDays} days, or ${v.emergencyUpgradeDays} in emergency mode. The withdrawal queue can take longer. Holders of ${v.rageQuitPercent}% of all stETH can force a group exit first.`,
        improvement: {
          to: 'warning',
          text: 'Give each holder 7 days beyond the queue to leave before an upgrade.',
        },
        sources: [
          { contract: 'EmergencyProtectedTimelock' },
          {
            contract: 'ImmutableDualGovernanceConfigProvider',
            title: 'Group exit threshold',
          },
        ],
      },
    },
    codebreaker: {
      safety: NO_TRUSTED_SETUP,
    },
  })
}
