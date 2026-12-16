import type { InMemoryCache } from '@l2beat/shared-pure'
import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import {
  type CurveVerifyingTxs,
  getCurveVerifyingTxs,
} from '~/server/features/post-quantum/getCurveVerifyingTxs'
import {
  getPostQuantumPageData,
  getPostQuantumSummary,
} from '~/server/features/post-quantum/getPostQuantumPageData'
import { getCachedPostQuantumProjects } from '~/server/features/post-quantum/getPostQuantumProjects'
import { getPostQuantumTvsChart } from '~/server/features/post-quantum/getPostQuantumTvsChart'
import {
  type Bn254Tracker,
  getBn254Tracker,
} from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { getLogger } from '~/server/utils/logger'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import { getSsrHelpers } from '~/trpc/server'
import type { Manifest } from '~/utils/Manifest'
import { optionToRange } from '~/utils/range/range'
import { getAdvisoryWindowRange } from '../privacy/bn254-flows/getBn254FlowsData'
import { renderPostQuantumArticleMarkdown } from './article/renderPostQuantumArticleMarkdown'
import {
  POST_QUANTUM_CHART_RANGE,
  POST_QUANTUM_DESCRIPTION,
} from './dashboard/postQuantumConstants'
import { renderPostQuantumMarkdown } from './dashboard/renderPostQuantumMarkdown'
import { PQAI_PATH } from './pqaiPaths'

const CACHE_TIMES = { ttl: 5 * 60, staleWhileRevalidate: 25 * 60 }

export async function getPqaiData(
  manifest: Manifest,
  cache: InMemoryCache,
  url: string,
): Promise<RenderData> {
  const [appLayoutProps, dashboard, activity] = await Promise.all([
    getAppLayoutProps(),
    cache.get({ key: ['pqai', 'dashboard'], ...CACHE_TIMES }, getDashboard),
    getCachedActivity(cache),
  ])

  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: 'PQAI',
        description: POST_QUANTUM_DESCRIPTION,
        url,
        openGraph: {
          image: `/meta-images${PQAI_PATH}/opengraph-image.png`,
        },
      }),
    },
    ssr: {
      page: 'PqaiPage',
      props: { ...appLayoutProps, ...dashboard, activity },
    },
  }
}

export async function getPqaiMarkdown(cache: InMemoryCache) {
  const [projects, tvsChart, activity, bn254Tracker] = await Promise.all([
    getCachedPostQuantumProjects(),
    getPostQuantumTvsChart({ range: optionToRange(POST_QUANTUM_CHART_RANGE) }),
    getCachedActivity(cache),
    readOptional('BN254 tracker', getBn254Tracker),
  ])
  const dashboard = renderPostQuantumMarkdown({
    projects,
    tvsChart,
    activity,
    bn254Tracker,
  })
  const article = renderPostQuantumArticleMarkdown(
    getPostQuantumSummary(projects),
    `${PRODUCTION_ORIGIN}${PQAI_PATH}`,
  )
  return `${dashboard}\n${article}\n`
}

async function getDashboard() {
  const helpers = getSsrHelpers()
  const tvsChartRange = optionToRange(POST_QUANTUM_CHART_RANGE)
  const bn254Range = getAdvisoryWindowRange()
  const [dashboard, bn254Tracker] = await Promise.all([
    getPostQuantumPageData(),
    // The BN254 flows page has the full picture, so the dashboard can do
    // without its strip when the data cannot be read.
    readOptional('BN254 tracker', async (): Promise<Bn254Tracker> => {
      const tracker = await getBn254Tracker()
      // The strip's line: the flows page's value-secured query.
      await helpers.queryClient.prefetchQuery(
        helpers.trpc.tvs.chartByProjects.queryOptions({
          projectIds: tracker.protocols.map((p) => p.id).sort(),
          range: bn254Range,
          forSummary: false,
        }),
      )
      return tracker
    }),
    helpers.queryClient.prefetchQuery(
      helpers.trpc.tvs.postQuantumChart.queryOptions({ range: tvsChartRange }),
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

/**
 * Cached apart from the rest and read outside the cache's error path, so a
 * failed read shows the chart as unavailable without being cached: the next
 * request asks again.
 */
function getCachedActivity(
  cache: InMemoryCache,
): Promise<CurveVerifyingTxs | undefined> {
  return readOptional('Curve-verifying transactions', () =>
    cache.get({ key: ['pqai', 'activity'], ...CACHE_TIMES }, () =>
      getCurveVerifyingTxs(),
    ),
  )
}

/** The page renders without this part, so a failure is logged and the part
 *  is shown as unavailable. */
async function readOptional<T>(
  part: string,
  read: () => Promise<T>,
): Promise<T | undefined> {
  try {
    return await read()
  } catch (error) {
    getLogger().for('getPqaiData').error(`${part} unavailable`, { error })
    return undefined
  }
}
