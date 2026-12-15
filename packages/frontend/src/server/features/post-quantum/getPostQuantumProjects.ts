import type {
  PostQuantumPrimitive,
  Project,
  ProjectPostQuantumContract,
} from '@l2beat/config'
import { getRowBackgroundColor } from '~/components/table/utils/rowType'
import { env } from '~/env'
import type { PostQuantumCategory } from '~/pages/pqai/dashboard/postQuantumConstants'
import { hasDefiProjectPage } from '~/server/features/defi/project/hasDefiProjectPage'
import { get7dTvsBreakdown } from '~/server/features/layer2s/tvs/get7dTvsBreakdown'
import { getTvsSyncWarning } from '~/server/features/layer2s/tvs/utils/syncStatus'
import type { CommonProjectEntry } from '~/server/features/utils/getCommonProjectEntry'
import { ps } from '~/server/projects'
import { FrontendInMemoryCache } from '~/utils/FrontendInMemoryCache'
import { manifest } from '~/utils/Manifest'
import { getUnderReviewStatus } from '~/utils/project/underReview'

/** A reviewed project with every affected contract, for the markdown page. */
export interface PostQuantumProject
  extends Pick<
    CommonProjectEntry,
    'slug' | 'name' | 'icon' | 'backgroundColor' | 'statuses'
  > {
  id: string
  category: PostQuantumCategory
  /** Project page; absent for DeFi projects without one. */
  href?: `/${string}`
  contracts: ProjectPostQuantumContract[]
  hasIncompletePrecompileScan: boolean
  hasTvs: boolean
  /** Value secured, in USD; absent when we don't track it. */
  tvsUsd?: number
  /** Change in value secured over the last 7 days, as a ratio. */
  tvsChange7d?: number
  sinceTimestamp?: number
  migratedAt?: number
}

export interface PostQuantumProjects {
  /** Still relying on affected contracts, by value secured. */
  affected: PostQuantumProject[]
  /** Once affected, now without any affected contract, newest first. */
  migrated: PostQuantumProject[]
  /** Reviewed projects (with a pq.json), whether affected, migrated, or unaffected. */
  reviewedProjects: number
  /** Active projects of the kinds the dashboard covers, reviewed or not. */
  trackedProjects: number
}

/** Shared eligibility predicate so chart totals and coverage counts always agree. */
export function isIncludedInPostQuantumTvs(
  project: Pick<PostQuantumProject, 'id' | 'hasTvs'>,
  excluded: ReadonlySet<string> = new Set(env.EXCLUDED_TVS_PROJECTS ?? []),
): boolean {
  return project.hasTvs && !excluded.has(project.id)
}

type PlacedProject = Project<
  never,
  | 'statuses'
  | 'scalingInfo'
  | 'privacyInfo'
  | 'interopConfig'
  | 'defiInfo'
  | 'liquidStaking'
  | 'ossificationHistory'
>

const cache = new FrontendInMemoryCache('getPostQuantumProjects')

/** Shared by the page, its chart and its markdown version. */
export function getCachedPostQuantumProjects(): Promise<PostQuantumProjects> {
  return cache.get(
    {
      key: ['post-quantum', 'projects'],
      ttl: 5 * 60,
      staleWhileRevalidate: 25 * 60,
    },
    getPostQuantumProjects,
  )
}

async function getPostQuantumProjects(): Promise<PostQuantumProjects> {
  const projects = await ps.getProjects({
    optional: [
      'statuses',
      'postQuantum',
      'scalingInfo',
      'privacyInfo',
      'interopConfig',
      'defiInfo',
      'liquidStaking',
      'ossificationHistory',
      'tvsConfig',
    ],
    whereNot: ['archivedAt'],
  })

  const placed = projects.flatMap((project) => {
    const placement = getPlacement(project)
    return placement ? [{ project, placement }] : []
  })
  const reviewed = placed.flatMap(({ project, placement }) =>
    project.postQuantum
      ? [{ project, placement, postQuantum: project.postQuantum }]
      : [],
  )

  const tvs = await get7dTvsBreakdown({
    type: 'projects',
    projectIds: reviewed.map(({ project }) => project.id),
  })

  const entries = reviewed.map(
    ({ project, placement, postQuantum }): PostQuantumProject => {
      const tvsUsd = tvs.projects[project.id]?.breakdown.total
      const tvsChange7d = tvs.projects[project.id]?.change.total
      const statuses = {
        yellowWarning: project.statuses?.yellowWarning,
        redWarning: project.statuses?.redWarning,
        underReview: getUnderReviewStatus({
          isUnderReview: !!project.statuses?.reviewStatus,
          impactfulChange: false,
        }),
        // A value that stopped updating is shown as such, as in the scaling tables
        syncWarning: getTvsSyncWarning(tvs.projects[project.id]?.syncState),
      }
      return {
        id: project.id,
        slug: project.slug,
        name: project.name,
        icon: manifest.getUrl(`/icons/${project.slug}.png`),
        backgroundColor: getRowBackgroundColor(statuses),
        statuses,
        ...placement,
        contracts: postQuantum.contracts,
        hasIncompletePrecompileScan:
          postQuantum.hasIncompletePrecompileScan ?? false,
        hasTvs: !!project.tvsConfig,
        tvsUsd,
        tvsChange7d,
        sinceTimestamp: postQuantum.sinceTimestamp,
        migratedAt: postQuantum.migratedAt,
      }
    },
  )

  const tvsOf = (entry: PostQuantumProject) => entry.tvsUsd ?? -1

  return {
    affected: entries
      .filter((e) => e.contracts.length > 0)
      .sort((a, b) => tvsOf(b) - tvsOf(a) || a.name.localeCompare(b.name)),
    migrated: entries
      .filter(
        (e) =>
          e.contracts.length === 0 &&
          e.migratedAt !== undefined &&
          !e.hasIncompletePrecompileScan,
      )
      .sort((a, b) => (b.migratedAt ?? 0) - (a.migratedAt ?? 0)),
    reviewedProjects: entries.length,
    trackedProjects: placed.length,
  }
}

function getPlacement(
  project: PlacedProject,
): Pick<PostQuantumProject, 'category' | 'href'> | undefined {
  if (project.scalingInfo) {
    return { category: 'layer2s', href: `/layer2s/projects/${project.slug}` }
  }
  if (project.privacyInfo) {
    return { category: 'privacy', href: `/privacy/projects/${project.slug}` }
  }
  if (project.interopConfig) {
    return { category: 'interop', href: `/interop/protocols/${project.slug}` }
  }
  if (project.defiInfo) {
    return {
      category: 'defi',
      ...(hasDefiProjectPage(project) && {
        href: `/defi/projects/${project.slug}` as const,
      }),
    }
  }
}

/** Curves first, plain signatures last: the order the table shows them in. */
const PRIMITIVE_ORDER: PostQuantumPrimitive[] = [
  'BN254',
  'BLS12-381',
  'KZG',
  'P-256',
  'P-384',
  'STARK curve',
  'Ed25519',
  'ECDSA',
]

export function getPrimitives(
  contracts: ProjectPostQuantumContract[],
): PostQuantumPrimitive[] {
  const used = new Set(contracts.flatMap((contract) => contract.primitives))
  return PRIMITIVE_ORDER.filter((primitive) => used.has(primitive))
}
