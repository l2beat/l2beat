import type { InMemoryCache } from '@l2beat/shared-pure'
import type { DehydratedState } from '@tanstack/react-query'
import { expect, mockObject } from 'earl'
import { env } from '~/env'
import {
  getLiquidStakingTvlChart,
  getLiquidStakingYieldChart,
} from '~/server/features/defi/liquid-staking/getLiquidStakingCharts'
import type { Manifest } from '~/utils/Manifest'
import type { ChartRange } from '~/utils/range/range'
import { getLiquidStakingData } from './getLiquidStakingData'

// Method: build the page's data from mock charts and compare the charts it
// embeds with the exact ones.
describe(getLiquidStakingData.name, () => {
  const originalMock = env.MOCK

  before(() => {
    env.MOCK = true
  })

  after(() => {
    env.MOCK = originalMock
  })

  it('embeds the stake, supply and ETH price exactly, and rounds the rest', async function () {
    this.timeout(20_000)
    const data = await getLiquidStakingData(
      mockObject<Manifest>({ getUrl: (url) => url }),
      '/defi/liquid-staking',
      mockObject<InMemoryCache>({ get: (_, fetch) => fetch() }),
    )
    const { queryState, defaultChartRange: range } = data.ssr.props as {
      queryState: DehydratedState
      defaultChartRange: ChartRange
    }
    const embedded = (name: string) =>
      queryState.queries.find((q) => JSON.stringify(q.queryKey).includes(name))
        ?.state.data

    const tvl = await getLiquidStakingTvlChart({ range })
    const yields = await getLiquidStakingYieldChart({ range })
    const embeddedTvl = embedded('liquidStakingTvlChart') as typeof tvl
    const embeddedYields = embedded('liquidStakingYieldChart') as typeof yields

    const exactTvl = (days: typeof tvl) =>
      days.map(({ staked, supply, ethPrice }) => ({ staked, supply, ethPrice }))
    expect(exactTvl(embeddedTvl)).toEqual(exactTvl(tvl))
    const exactYields = (days: typeof yields) =>
      days.map(({ ethStaked, ethStakedUsd }) => ({ ethStaked, ethStakedUsd }))
    expect(exactYields(embeddedYields)).toEqual(exactYields(yields))

    expect(embeddedTvl).not.toEqual(tvl)
    expect(embeddedYields).not.toEqual(yields)
  })
})
