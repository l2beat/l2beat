import type { InMemoryCache } from '@l2beat/shared-pure'
import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { getPostQuantumPageData } from '~/server/features/post-quantum/getPostQuantumPageData'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import { getSsrHelpers } from '~/trpc/server'
import type { Manifest } from '~/utils/Manifest'
import { optionToRange } from '~/utils/range/range'
import { getCensus } from './census/getCensus'
import { getProjectPreviews } from './content/getProjectPreviews'
import { POST_QUANTUM_TVS_CHART_RANGE_ARGS } from './dashboard/postQuantumConstants'

export const PQAI_DESCRIPTION =
  'Tracking Ethereum’s move off elliptic-curve cryptography: a dashboard of the projects and contracts that rely on quantum-vulnerable cryptography and the value they secure, the protocol upgrades core developers are building for Hegotá, and practical guidance for accounts and apps.'

export async function getPqaiData(
  manifest: Manifest,
  cache: InMemoryCache,
  url: string,
): Promise<RenderData> {
  const [appLayoutProps, dashboard, projectPreviews] = await Promise.all([
    getAppLayoutProps(),
    cache.get(
      {
        key: ['pqai', 'dashboard'],
        ttl: 5 * 60,
        staleWhileRevalidate: 25 * 60,
      },
      getDashboard,
    ),
    getProjectPreviews(manifest),
  ])

  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: 'PQAI',
        description: PQAI_DESCRIPTION,
        url,
        openGraph: {
          image: '/meta-images/pqai/opengraph-image.png',
        },
      }),
    },
    ssr: {
      page: 'PqaiPage',
      props: {
        ...appLayoutProps,
        census: getCensus(),
        ...dashboard,
        projectPreviews,
      },
    },
  }
}

async function getDashboard() {
  const helpers = getSsrHelpers()
  const tvsChartRange = optionToRange(...POST_QUANTUM_TVS_CHART_RANGE_ARGS)
  const [dashboard] = await Promise.all([
    getPostQuantumPageData(),
    helpers.queryClient.prefetchQuery(
      helpers.trpc.tvs.postQuantumChart.queryOptions({
        range: tvsChartRange,
      }),
    ),
  ])
  return { dashboard, tvsChartRange, queryState: helpers.dehydrate() }
}
