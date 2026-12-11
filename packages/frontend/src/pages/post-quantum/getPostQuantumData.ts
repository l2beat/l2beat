import type { InMemoryCache } from '@l2beat/shared-pure'
import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { getPostQuantumPageData } from '~/server/features/post-quantum/getPostQuantumPageData'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import { getSsrHelpers } from '~/trpc/server'
import type { Manifest } from '~/utils/Manifest'
import { optionToRange } from '~/utils/range/range'
import {
  POST_QUANTUM_DESCRIPTION,
  POST_QUANTUM_TVS_CHART_RANGE_ARGS,
} from './postQuantumConstants'

export async function getPostQuantumData(
  manifest: Manifest,
  cache: InMemoryCache,
  url: string,
): Promise<RenderData> {
  const [appLayoutProps, data] = await Promise.all([
    getAppLayoutProps(),
    cache.get(
      {
        key: ['post-quantum', 'data'],
        ttl: 5 * 60,
        staleWhileRevalidate: 25 * 60,
      },
      getCachedData,
    ),
  ])

  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        title: 'PQ smart contract readiness - ETHBEAT',
        description: POST_QUANTUM_DESCRIPTION,
        url,
        openGraph: {
          // No artwork of its own yet.
          image: '/meta-images/home/opengraph-image.png',
        },
      }),
    },
    ssr: {
      page: 'PostQuantumPage',
      props: {
        ...appLayoutProps,
        ...data,
      },
    },
  }
}

async function getCachedData() {
  const helpers = getSsrHelpers()
  const [data] = await Promise.all([
    getPostQuantumPageData(),
    helpers.queryClient.prefetchQuery(
      helpers.trpc.tvs.postQuantumChart.queryOptions({
        range: optionToRange(...POST_QUANTUM_TVS_CHART_RANGE_ARGS),
      }),
    ),
  ])
  return { data, queryState: helpers.dehydrate() }
}
