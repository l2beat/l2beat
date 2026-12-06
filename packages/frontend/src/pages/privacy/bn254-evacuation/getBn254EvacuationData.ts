import { type InMemoryCache, UnixTime } from '@l2beat/shared-pure'
import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { getBn254Evacuation } from '~/server/features/privacy/bn254-evacuation/getBn254Evacuation'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import { getSsrHelpers } from '~/trpc/server'
import type { Manifest } from '~/utils/Manifest'
import {
  type ChartRange,
  type ChartRangePredefinedOption,
  optionToRange,
} from '~/utils/range/range'
import { BN254_ADVISORY, BN254_EVACUATION_PATH } from './bn254Advisory'

const TITLE = 'BN254 evacuation tracker'
const DESCRIPTION =
  'Value held by privacy protocols that verify BN254 proofs, and what left them since the Ethereum Foundation advised treating the curve as insecure.'

export async function getBn254EvacuationData(
  manifest: Manifest,
  url: string,
  cache: InMemoryCache,
): Promise<RenderData> {
  const [appLayoutProps, tracker] = await Promise.all([
    getAppLayoutProps(),
    cache.get(
      {
        key: ['privacy', 'bn254-evacuation', 'data'],
        ttl: 5 * 60,
        staleWhileRevalidate: 25 * 60,
      },
      getBn254EvacuationTrackerProps,
    ),
  ])

  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: TITLE,
        title: 'BN254 Privacy Protocol Evacuation Tracker - ETHBEAT',
        description: DESCRIPTION,
        url,
        openGraph: {
          image: `/meta-images${BN254_EVACUATION_PATH}/opengraph-image.png`,
        },
      }),
    },
    ssr: {
      page: 'Bn254EvacuationPage',
      props: { ...appLayoutProps, ...tracker },
    },
  }
}

/**
 * Everything the tracker module needs, with its first charts prefetched, so
 * another page can embed it by spreading these into its props.
 */
export async function getBn254EvacuationTrackerProps() {
  const helpers = getSsrHelpers()
  const evacuation = await getBn254Evacuation()
  const defaultRange = getAdvisoryWindowRange()
  const projectIds = evacuation.protocols.map((p) => p.id).sort()
  const flowProjectIds = evacuation.protocols
    .filter((p) => typeof p.flows === 'object')
    .map((p) => p.id)
    .sort()

  await Promise.all([
    helpers.queryClient.prefetchQuery(
      helpers.trpc.tvs.chartByProjects.queryOptions({
        projectIds,
        range: defaultRange,
        forSummary: false,
      }),
    ),
    helpers.queryClient.prefetchQuery(
      helpers.trpc.privacy.flowsChart.queryOptions({
        projectIds: flowProjectIds,
        range: defaultRange,
      }),
    ),
  ])

  return {
    evacuation,
    defaultRange,
    queryState: helpers.dehydrate(),
  }
}

const WINDOW_OPTIONS: ChartRangePredefinedOption[] = [
  '7d',
  '30d',
  '90d',
  '1y',
  'max',
]

/** The shortest preset that still shows the day before the advisory. */
export function getAdvisoryWindowRange(
  advisoryTimestamp = BN254_ADVISORY.timestamp,
): ChartRange {
  for (const option of WINDOW_OPTIONS) {
    const range = optionToRange(option)
    if (range[0] === null || range[0] < advisoryTimestamp - UnixTime.DAY) {
      return range
    }
  }
  return optionToRange('max')
}
