import { ChainSpecificAddress, UnixTime } from '@l2beat/shared-pure'
import { liquidStakingListing } from '../../templates/liquidStakingListing'

const rswETH = ChainSpecificAddress(
  'eth:0xFAe103DC9cf190eD75350761e95403b7b8aFa6c0',
)

export const rsweth = liquidStakingListing({
  id: 'rsweth',
  name: 'Swell rswETH',
  shortName: 'rswETH',
  addedAt: UnixTime(1795564800), // 2026-11-25
  tvl: { source: 'l2beat' },
  tracking: {
    contracts: {
      type: 'rate',
      token: rswETH,
      symbol: 'rswETH',
      rate: {
        address: rswETH,
        method: 'function getRate() view returns (uint256)',
      },
    },
    // Each pool was the best market for a while; the Uniswap and PancakeSwap
    // ones have since emptied.
    marketQuotes: [
      {
        type: 'curve',
        pool: ChainSpecificAddress(
          'eth:0xeE04382c4cA6c450213923fE0f0daB19b0ff3939',
        ),
        i: 1,
        j: 0,
      },
      { type: 'pancakeV3', fee: 500 },
      { type: 'uniswapV3', fee: 500 },
    ],
    // An hour after rswETH's deployment, 2024-01-26.
    sinceTimestamp: UnixTime(1706244695),
    badRatePeriods: [
      {
        from: UnixTime.fromDate(new Date('2026-10-22T00:00:00Z')),
        to: UnixTime.fromDate(new Date('2026-10-31T14:00:00Z')),
        reason:
          "Inflated through the compromised oracle-bot key until Swell's multisig walked it back.",
      },
    ],
  },
  milestones: [
    {
      title: 'Oracle key compromised, rate inflated',
      url: 'https://x.com/swellnetworkio/status/2115793864460304610',
      date: '2026-10-21T00:00:00Z',
      description:
        "A stolen oracle key raised rswETH's rate by 5%; Swell's multisig reset it on 31 October.",
      type: 'incident',
    },
  ],
})
