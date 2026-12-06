import { get7dTvsBreakdown } from '~/server/features/layer2s/tvs/get7dTvsBreakdown'
import { getTvsTargetTimestamp } from '~/server/features/layer2s/tvs/utils/getTvsTargetTimestamp'
import { ps } from '~/server/projects'
import { FrontendInMemoryCache } from '~/utils/FrontendInMemoryCache'
import { manifest } from '~/utils/Manifest'
import { type Bn254Exposure, buildBn254Exposure } from './buildBn254Exposure'

const cache = new FrontendInMemoryCache('getBn254Exposure')

/** Shared by the page and its markdown version. */
export function getCachedBn254Exposure(): Promise<Bn254Exposure> {
  return cache.get(
    { key: ['bn254', 'exposure'], ttl: 5 * 60, staleWhileRevalidate: 25 * 60 },
    getBn254Exposure,
  )
}

async function getBn254Exposure(): Promise<Bn254Exposure> {
  const [zkCatalogProjects, linkedProjects, tvs] = await Promise.all([
    ps.getProjects({
      select: ['zkCatalogInfo'],
      optional: ['archivedAt', 'privacyInfo'],
    }),
    ps.getProjects({
      select: ['statuses'],
      optional: [
        'archivedAt',
        'daBridge',
        'privacyInfo',
        'scalingInfo',
        'scalingRisks',
        'scalingStage',
      ],
    }),
    get7dTvsBreakdown({ type: 'all' }),
  ])

  return buildBn254Exposure({
    zkCatalogProjects,
    linkedProjects,
    tvs,
    // The ZK Catalog dates its links against the same TVS target.
    at: getTvsTargetTimestamp(),
    getIcon: (slug) => manifest.getUrl(`/icons/${slug}.png`),
  })
}
