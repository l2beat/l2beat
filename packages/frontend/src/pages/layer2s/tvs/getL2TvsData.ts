import { HOMEPAGE_MILESTONES } from '@l2beat/config'
import type { InMemoryCache } from '@l2beat/shared-pure'
import type { Request } from 'express'
import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { getL2TvsEntries } from '~/server/features/layer2s/tvs/getL2TvsEntries'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import { getSsrHelpers } from '~/trpc/server'
import type { Manifest } from '~/utils/Manifest'
import { getBadgeLookup } from '~/utils/project/getBadgeWithParams'
import { optionToRange } from '~/utils/range/range'

export async function getL2TvsData(
  req: Request<
    unknown,
    unknown,
    unknown,
    { tab: 'rollups' | 'validiumsAndOptimiums' | 'others' }
  >,
  manifest: Manifest,
  cache: InMemoryCache,
): Promise<RenderData> {
  const [appLayoutProps, data] = await Promise.all([
    getAppLayoutProps(),
    cache.get(
      {
        key: ['layer2s', 'tvs', 'data', req.query.tab],
        ttl: 5 * 60,
        staleWhileRevalidate: 25 * 60,
      },
      () => getCachedData(cache, req.query.tab),
    ),
  ])

  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: 'Total value secured',
        description:
          'Track total value secured across Ethereum scaling solutions.',
        url: req.originalUrl,
        openGraph: {
          image: '/meta-images/layer2s/value-secured/opengraph-image.png',
        },
      }),
    },
    ssr: {
      page: 'L2TvsPage',
      props: {
        ...appLayoutProps,
        ...data,
        milestones: HOMEPAGE_MILESTONES,
        badgeLookup: getBadgeLookup(data.entries),
      },
    },
  }
}

async function getCachedData(
  cache: InMemoryCache,
  tab: 'rollups' | 'validiumsAndOptimiums' | 'others',
) {
  const entries = await getL2TvsEntries()

  const chartState = await cache.get(
    {
      key: ['layer2s', 'tvs', 'data', 'query-state', tab],
      ttl: 5 * 60,
      staleWhileRevalidate: 25 * 60,
    },
    () => getQueryState(tab, entries),
  )

  return {
    entries,
    ...chartState,
  }
}

async function getQueryState(
  tab: 'rollups' | 'validiumsAndOptimiums' | 'others',
  entries: Awaited<ReturnType<typeof getL2TvsEntries>>,
) {
  const helpers = getSsrHelpers()
  const defaultChartRange = optionToRange('1y')

  await Promise.all([
    helpers.queryClient.prefetchQuery(
      helpers.trpc.tvs.detailedChart.queryOptions({
        filter: {
          type: 'projects',
          projectIds: entries[tab].map((entry) => entry.id),
        },
        range: defaultChartRange,
        excludeAssociatedTokens: false,
        excludeRwaRestrictedTokens: true,
      }),
    ),
    helpers.queryClient.prefetchQuery(
      helpers.trpc.tvs.table.queryOptions({
        type: tab,
        excludeAssociatedTokens: false,
        excludeRwaRestrictedTokens: true,
      }),
    ),
    helpers.queryClient.prefetchQuery(
      helpers.trpc.tvs.chartStats.queryOptions({
        filter: {
          type: 'projects',
          projectIds: [
            ...entries.rollups,
            ...entries.validiumsAndOptimiums,
            ...entries.others,
          ].map((entry) => entry.id),
        },
        excludeAssociatedTokens: false,
        excludeRwaRestrictedTokens: true,
      }),
    ),
  ])
  // Cached together, so the page asks for the range the chart was fetched for.
  return { defaultChartRange, queryState: helpers.dehydrate() }
}
