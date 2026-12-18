// Reviewed path:
// stake.lido.fi at ethereum-staking-widget 0.168.0 (commit 51d9629f), read in
// source. The page is hosted and a separate wallet holds the keys. The
// keyholder cells restate the liquid staking risks of this project.

import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

const SDK =
  'https://github.com/lidofinance/lido-ethereum-sdk/blob/b18995fc43483234fb17cfb3212e4daea67300e4/packages/sdk/src/'

export function lidoParties(v: {
  upgradeTiming: string
  rageQuitPercent: number
  oracleQuorum: number
  oracleMembers: number
  pause: string
}) {
  return defineParties({
    scope:
      'Stake ETH and redeem stETH through the Ethereum withdrawal queue using stake.lido.fi (widget 0.168.0). We assume your wallet displays the target, spender, recipient and amount independently.',
    public: {
      see: {
        sentiment: 'neutral',
        text: 'Stakes, wraps and withdrawal requests are public by design.',
      },
    },
    app: {
      take: {
        sentiment: 'warning',
        text: 'A changed page can ask for a different payment or approval. Check the contract, spender, recipient and amount before signing.',
        sources: [
          {
            title: 'Staking widget source',
            url: 'https://github.com/lidofinance/ethereum-staking-widget/tree/51d9629f',
          },
          {
            contract: 'WithdrawalQueueERC721',
            title: 'Withdrawal requests and claims',
          },
        ],
      },
    },
    servers: {
      stop: {
        sentiment: 'warning',
        text: 'Lido can block your address in the app. You can stake, request a withdrawal and claim ETH directly through the contracts.',
        sources: [
          { contract: 'WithdrawalQueueERC721' },
          { contract: 'LidoLocator' },
          {
            title: 'Widget source at the reviewed release',
            url: 'https://github.com/lidofinance/ethereum-staking-widget/tree/51d9629f',
          },
        ],
      },
      take: {
        sentiment: 'good',
        text: 'The widget builds the calls locally. It checks contract addresses against LidoLocator. The node supplies queue hints for claims.',
        sources: [
          { contract: 'LidoLocator' },
          {
            title: 'Stake amount and referral',
            url: SDK + 'stake/stake.ts#L227-L254',
          },
          {
            title: 'Withdrawal amount and recipient',
            url: SDK + 'withdraw/request/request.ts#L192-L219',
          },
          {
            title: 'Claim request IDs and queue hints',
            url: SDK + 'withdraw/claim/claim.ts#L99-L121',
          },
          {
            title:
              'The staking widget checks the SDK addresses against LidoLocator',
            url: 'https://github.com/lidofinance/ethereum-staking-widget/blob/51d9629f/modules/web3/web3-provider/lido-sdk.tsx#L45-L62',
          },
        ],
      },
    },
    keyholders: {
      stop: {
        sentiment: 'bad',
        text: v.pause,
        sources: [
          {
            contract: 'WithdrawalQueueERC721',
            title: 'Queue pause and resume roles',
          },
          { section: 'permissions' },
          {
            contract: 'DualGovernance',
            title: 'resealSealable and the Reseal Committee',
          },
          {
            contract: 'ResealManager',
            title: 'Extension of an existing pause',
          },
        ],
      },
      take: {
        sentiment: 'bad',
        verdict: 'Can block exits',
        text: `New withdrawals need reports from ${v.oracleQuorum} of ${v.oracleMembers} oracle members. You cannot force finalization if they stop. ${v.upgradeTiming} A group exit requires holders to lock ${v.rageQuitPercent}% of stETH.`,
        sources: [
          { contract: 'AccountingOracle' },
          { contract: 'WithdrawalQueueERC721' },
          { contract: 'EmergencyProtectedTimelock' },
          {
            contract: 'ImmutableDualGovernanceConfigProvider',
            title: 'Group exit threshold',
          },
        ],
      },
    },
    codebreaker: {
      take: NO_TRUSTED_SETUP,
    },
  })
}
