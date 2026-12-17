// Reviewed path:
// stake.lido.fi at ethereum-staking-widget 0.168.0 (commit 51d9629f), read in
// source. The page is hosted and a separate wallet holds the keys. The
// keyholder cells restate the liquid staking risks of this project.

import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

export function lidoParties(v: {
  upgradeTiming: string
  rageQuitPercent: number
  oracleQuorum: number
  oracleMembers: number
  pauseCommittee: string
  pauseDays: number
}) {
  return defineParties({
    public: {
      see: {
        sentiment: 'neutral',
        text: 'Stakes, wraps and withdrawal requests are public by design.',
      },
    },
    app: {
      take: {
        sentiment: 'warning',
        text: 'When staking ETH or redeeming stETH, a changed page can request a different payment or approval. Check the contract, spender and amount in your wallet.',
      },
    },
    servers: {
      stop: {
        sentiment: 'warning',
        text: 'Lido can refuse your address before signing. Direct calls to the contracts bypass the check.',
      },
      take: {
        sentiment: 'good',
        text: 'The app builds staking and withdrawal calls locally and checks contract addresses against Lido’s onchain registry.',
        sources: [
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
        text: `A ${v.pauseCommittee} committee can pause the queue for ${v.pauseDays} days. A second committee can extend the pause indefinitely.`,
      },
      take: {
        sentiment: 'bad',
        text: `${v.upgradeTiming} A holder cannot count on others locking ${v.rageQuitPercent}% of stETH to trigger a group exit. Without ${v.oracleQuorum} of ${v.oracleMembers} oracle votes, new withdrawals cannot finalize.`,
      },
    },
    codebreaker: {
      take: NO_TRUSTED_SETUP,
    },
  })
}
