import { expect } from 'earl'
import type { StakingCompanyShare } from '~/server/features/defi/liquid-staking/getStakingCompanies'
import type { StakingCompaniesHistory } from '~/server/features/defi/liquid-staking/getStakingCompaniesHistory'
import {
  type TvlBreakdown,
  toBreakdown,
} from '~/server/features/defi/liquid-staking/liquidStakingTvlBreakdown'
import {
  getCompanyLayers,
  getDrawnCompanies,
  splitOthers,
} from './companyLayers'

const HISTORY: StakingCompaniesHistory = {
  timestamps: [100, 200],
  totalEth: [1_000, 2_000],
  companies: {
    bitmine: [0, 400],
    coinbase: [300, 400],
  },
}

describe(splitOthers.name, () => {
  it("applies each company's share of the dataset's stake to our stake", () => {
    // Our stake is 10% above the dataset's 2,000.
    const split = splitOthers(
      [row(200, 2_200)],
      [company('bitmine'), company('coinbase')],
      HISTORY,
    )

    expect(split.get(200)).toEqual({
      companies: { bitmine: 440, coinbase: 440 },
      rest: 2_200 - 500 - 880,
    })
  })

  it('reads a day between two frames from both', () => {
    // A quarter of the way: 1,250 staked, BitMine 100, Coinbase 325.
    const split = splitOthers(
      [row(125, 1_250)],
      [company('bitmine'), company('coinbase')],
      HISTORY,
    )

    expect(split.get(125)?.companies).toEqual({ bitmine: 100, coinbase: 325 })
  })

  it('holds the nearest frame before the first and after the last', () => {
    const split = splitOthers(
      [row(50, 1_000), row(250, 2_000)],
      [company('coinbase')],
      HISTORY,
    )

    expect(split.get(50)?.companies).toEqual({ coinbase: 300 })
    expect(split.get(250)?.companies).toEqual({ coinbase: 400 })
  })

  it('leaves out the ETH behind a token the chart draws on its own', () => {
    const split = splitOthers(
      [row(200, 2_000, { lido: 500, cbeth: 150 })],
      [company('coinbase', 'cbeth')],
      HISTORY,
    )

    expect(split.get(200)).toEqual({
      companies: { coinbase: 250 },
      rest: 2_000 - 650 - 250,
    })
  })

  it('draws nothing for a company whose token is larger than its stake', () => {
    const split = splitOthers(
      [row(200, 2_000, { lido: 500, cbeth: 450 })],
      [company('coinbase', 'cbeth')],
      HISTORY,
    )

    expect(split.get(200)?.companies).toEqual({ coinbase: 0 })
  })

  it('cuts the companies, the largest first, to what the other stakers leave', () => {
    const split = splitOthers(
      [row(200, 2_000, { lido: 1_500 })],
      [company('bitmine'), company('coinbase')],
      HISTORY,
    )

    expect(split.get(200)).toEqual({
      companies: { bitmine: 400, coinbase: 100 },
      rest: 0,
    })
  })

  it('leaves a company without a history with the rest', () => {
    const split = splitOthers([row(200, 2_000)], [company('okx')], HISTORY)

    expect(split.get(200)).toEqual({ companies: {}, rest: 1_500 })
  })

  it('skips a day without the stake or without the other stakers', () => {
    const split = splitOthers(
      [
        toBreakdown({ ...row(100, 1_000), staked: null }),
        toBreakdown({ ...row(200, 2_000), projects: { lido: null } }),
      ],
      [company('coinbase')],
      HISTORY,
    )

    expect([...split]).toEqual([])
  })
})

describe(getDrawnCompanies.name, () => {
  it('keeps the companies with a part on any day, in their order', () => {
    const companies = [company('bitmine'), company('binance'), company('okx')]
    const split = new Map([
      [100, { companies: { bitmine: 0, binance: 0, okx: 5 }, rest: 10 }],
      [200, { companies: { bitmine: 7, binance: 0, okx: 5 }, rest: 10 }],
    ])

    expect(
      getDrawnCompanies(companies, split).map((company) => company.id),
    ).toEqual(['bitmine', 'okx'])
  })

  it('keeps none when the days are not split', () => {
    expect(getDrawnCompanies([company('bitmine')], new Map())).toEqual([])
  })
})

describe(getCompanyLayers.name, () => {
  const companies = [company('bitmine'), company('coinbase', 'cbeth')]
  const split = splitOthers([row(200, 2_000)], companies, HISTORY)
  const layers = getCompanyLayers(companies, split, {})

  it("reads each company's part and the rest from the split", () => {
    const day = row(200, 2_000)

    expect(layers.companies.map((layer) => layer.value(day))).toEqual([
      400, 400,
    ])
    expect(layers.rest.value(day)).toEqual(700)
  })

  it('has no value on a day that is not split', () => {
    const day = row(300, 2_000)

    expect(layers.companies.map((layer) => layer.value(day))).toEqual([
      null,
      null,
    ])
    expect(layers.rest.value(day)).toEqual(null)
  })

  it('says in the label that the layer leaves out the token', () => {
    expect(layers.companies.map((layer) => layer.label)).toEqual([
      'bitmine',
      'coinbase* excl. cbeth',
    ])
  })
})

/** A day with Lido's 500 ETH (or `projects`) inside the stake. */
function row(
  timestamp: number,
  staked: number,
  projects: Record<string, number | null> = { lido: 500 },
): TvlBreakdown {
  return toBreakdown({
    timestamp,
    projects,
    staked,
    supply: null,
    ethPrice: null,
  })
}

/** Named by its id; with a token, part of its stake is inferred. */
function company(id: string, tokenId?: string): StakingCompanyShare {
  return {
    id,
    name: id,
    kind: 'exchange',
    eth: 0,
    inferredEth: tokenId ? 1 : 0,
    stakedEthShare: 0,
    outsideTokenShare: 0,
    ...(tokenId && {
      token: { id: tokenId, name: tokenId, eth: 0, stakedEthShare: 0 },
    }),
  }
}
