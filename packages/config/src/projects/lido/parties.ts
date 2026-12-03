// Prototype of the rosette proposal. Rated by the draft framework for
// stake.lido.fi at ethereum-staking-widget 0.168.0 (commit 51d9629f), read in
// source. The page is hosted and a separate wallet holds the keys. The
// keyholder cells restate the liquid staking risks of this project.

import { defineParties } from '../../common/parties'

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
        text: 'Whoever serves stake.lido.fi can change the page at each visit, at once. A changed page can ask your wallet to sign another call, so read what your wallet shows.',
      },
    },
    servers: {
      stop: {
        sentiment: 'warning',
        text: "Lido's server screens your address before every stake, wrap, request and claim, and can refuse it. The contracts take the same calls directly.",
      },
      take: {
        sentiment: 'good',
        text: 'The page builds every call itself and checks its contract addresses against the onchain locator.',
      },
    },
    keyholders: {
      stop: {
        sentiment: 'warning',
        text: `A ${v.pauseCommittee} committee can pause the withdrawal queue for ${v.pauseDays} days at once, and another can extend that. Selling stETH stays.`,
      },
      take: {
        sentiment: 'bad',
        text: `Lido DAO voters can change the code after at least ${v.upgradeDelay}, and a ${v.oracleQuorum}-of-${v.oracleMembers} oracle committee writes the rate. Holders locking ${v.rageQuitPercent}% of stETH can leave before a change applies.`,
      },
    },
    codebreaker: {
      take: {
        sentiment: 'good',
        text: 'No trusted setup.',
      },
    },
  })
}
