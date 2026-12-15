// Reviewed path:
// stake.lido.fi at ethereum-staking-widget 0.168.0 (commit 51d9629f), read in
// source. The page is hosted and a separate wallet holds the keys. The
// keyholder cells restate the liquid staking risks of this project.

import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

export function lidoParties(v: {
  upgradeDelay: string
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
        text: 'A changed staking page can request a different payment or approval. Check the contract, spender and amount in your wallet.',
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
      },
    },
    keyholders: {
      stop: {
        sentiment: 'warning',
        text: `A ${v.pauseCommittee} committee can pause the queue for ${v.pauseDays} days. A second committee can extend the pause indefinitely.`,
      },
      take: {
        sentiment: 'bad',
        text: `DAO upgrades take at least ${v.upgradeDelay}. Triggering a group exit requires locking ${v.rageQuitPercent}% of stETH. Without ${v.oracleQuorum}/${v.oracleMembers} oracle votes, withdrawals cannot finish.`,
      },
    },
    codebreaker: {
      take: NO_TRUSTED_SETUP,
    },
  })
}
