import type { InMemoryCache } from '@l2beat/shared-pure'
import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { getPostQuantumPageData } from '~/server/features/post-quantum/getPostQuantumPageData'
import { getBn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import { getSsrHelpers } from '~/trpc/server'
import type { Manifest } from '~/utils/Manifest'
import { optionToRange } from '~/utils/range/range'
import { getAdvisoryWindowRange } from '../privacy/bn254-flows/getBn254FlowsData'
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
  const bn254Range = getAdvisoryWindowRange()
  const [dashboard, bn254Tracker] = await Promise.all([
    getPostQuantumPageData(),
    // The BN254 flows page has the full picture, so the guide can do
    // without its figures when the data cannot be read.
    getBn254Tracker()
      .then(async (tracker) => {
        // The advisory panel's chart: the flows page's value-secured query.
        await helpers.queryClient.prefetchQuery(
          helpers.trpc.tvs.chartByProjects.queryOptions({
            projectIds: tracker.protocols.map((p) => p.id).sort(),
            range: bn254Range,
            forSummary: false,
          }),
        )
        return tracker
      })
      .catch(() => undefined),
    helpers.queryClient.prefetchQuery(
      helpers.trpc.tvs.postQuantumChart.queryOptions({
        range: tvsChartRange,
      }),
    ),
  ])
  return {
    dashboard,
    tvsChartRange,
    bn254Tracker,
    bn254Range,
    queryState: helpers.dehydrate(),
  }
}
