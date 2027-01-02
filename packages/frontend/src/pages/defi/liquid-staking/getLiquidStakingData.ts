import type {
  InMemoryCache,
  LiquidStakingYieldPoint,
} from '@l2beat/shared-pure'
import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { LIQUID_STAKING_DESCRIPTION } from '~/consts/summaryPageDescriptions'
import { loadLiquidStakingEntries } from '~/server/features/defi/liquid-staking/getLiquidStakingEntries'
import { getStakingCompanies } from '~/server/features/defi/liquid-staking/getStakingCompanies'
import {
  getLatestComplete,
  type TvlBreakdown,
} from '~/server/features/defi/liquid-staking/liquidStakingTvlBreakdown'
import { roundQueryState } from '~/server/utils/roundQueryState'
import { getMetadata } from '~/ssr/head/getMetadata'
import { getItemListStructuredData } from '~/ssr/head/structured-data/getItemListStructuredData'
import type { RenderData } from '~/ssr/types'
import { getSsrHelpers } from '~/trpc/server'
import type { Manifest } from '~/utils/Manifest'
import { optionToRange } from '~/utils/range/range'

export async function getLiquidStakingData(
  manifest: Manifest,
  url: string,
  cache: InMemoryCache,
): Promise<RenderData> {
  const {
    appLayoutProps,
    entries,
    tvlLatest,
    stakingCompanies,
    defaultChartRange,
    queryState,
  } = await cache.get(
    {
      key: ['defi', 'liquid-staking', 'data'],
      ttl: 5 * 60,
      staleWhileRevalidate: 25 * 60,
    },
    getCachedData,
  )

  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: 'Liquid Staking',
        title: 'Ethereum Liquid Staking: Risks, Yield & Cost of Exit - ETHBEAT',
        description: LIQUID_STAKING_DESCRIPTION,
        url,
        openGraph: {
          image: '/meta-images/defi/liquid-staking/opengraph-image.png',
        },
        structuredData: (page) => [
          getItemListStructuredData(page, {
            name: 'Liquid staking protocols',
            items: entries.flatMap((entry) =>
              entry.href ? [{ name: entry.name, path: entry.href }] : [],
            ),
          }),
        ],
      }),
    },
    ssr: {
      page: 'LiquidStakingPage',
      props: {
        ...appLayoutProps,
        entries,
        tvlLatest,
        stakingCompanies,
        defaultChartRange,
        queryState,
      },
    },
  }
}

async function getCachedData() {
  const helpers = getSsrHelpers()
  const defaultChartRange = optionToRange('1y')
  const tvlChartQuery = helpers.trpc.defi.liquidStakingTvlChart.queryOptions({
    range: defaultChartRange,
  })
  const yieldChartQuery =
    helpers.trpc.defi.liquidStakingYieldChart.queryOptions({
      range: defaultChartRange,
    })

  const [appLayoutProps, tvlChart, { entries }] = await Promise.all([
    getAppLayoutProps(),
    // The chart queries also fill the query cache, so the charts hydrate
    // without a request.
    helpers.queryClient.fetchQuery(tvlChartQuery),
    loadLiquidStakingEntries(async () => {
      const [yieldChart, costOfExit] = await Promise.all([
        helpers.queryClient.fetchQuery(yieldChartQuery),
        helpers.queryClient.fetchQuery(
          helpers.trpc.defi.liquidStakingCostOfExitChart.queryOptions({
            range: defaultChartRange,
          }),
        ),
      ])
      return { yield: yieldChart, costOfExit }
    }),
  ])

  return {
    appLayoutProps,
    entries,
    // Every range ends today, so the default one's latest day is the latest.
    tvlLatest: getLatestComplete(tvlChart),
    stakingCompanies: await getStakingCompanies(entries),
    defaultChartRange,
    // The page shows how the stake and supply changed over the range, and
    // multiplies by the ETH price, so those stay exact. So does the cost of
    // exit, as some of its values are ties.
    queryState: roundQueryState(helpers.dehydrate(), [
      {
        queryKey: tvlChartQuery.queryKey,
        exactFields: [
          'staked',
          'supply',
          'ethPrice',
        ] satisfies (keyof TvlBreakdown)[],
      },
      {
        queryKey: yieldChartQuery.queryKey,
        exactFields: [
          'ethStaked',
          'ethStakedUsd',
        ] satisfies (keyof LiquidStakingYieldPoint)[],
      },
    ]),
  }
}
