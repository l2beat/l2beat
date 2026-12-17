import {
  POST_QUANTUM_PRIMITIVES,
  type PostQuantumPrimitive,
  type Project,
  type ProjectPostQuantumContract,
  type ProjectPostQuantumStep,
} from '@l2beat/config'
import { getRowBackgroundColor } from '~/components/table/utils/rowType'
import { env } from '~/env'
import type { PostQuantumCategory } from '~/pages/pqai/dashboard/postQuantumConstants'
import {
  getTvsUsd,
  type PostQuantumTvs,
} from '~/pages/pqai/dashboard/postQuantumTvs'
import { hasDefiProjectPage } from '~/server/features/defi/project/hasDefiProjectPage'
import {
  get7dTvsBreakdown,
  type ProjectSevenDayTvsBreakdown,
} from '~/server/features/layer2s/tvs/get7dTvsBreakdown'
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
  tvs: PostQuantumTvs
  sinceTimestamp?: number
  migratedAt?: number
  /** What it has done so far, newest first. */
  progress: ProjectPostQuantumStep[]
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

  const excluded = new Set(env.EXCLUDED_TVS_PROJECTS ?? [])
  const entries = reviewed.map(
    ({ project, placement, postQuantum }): PostQuantumProject => {
      const projectTvs = toTvs(
        !!project.tvsConfig && !excluded.has(project.id),
        tvs.projects[project.id],
      )
      const statuses = {
        yellowWarning: project.statuses?.yellowWarning,
        redWarning: project.statuses?.redWarning,
        underReview: getUnderReviewStatus({
          isUnderReview: !!project.statuses?.reviewStatus,
          impactfulChange: false,
        }),
        // A value that stopped updating is shown as such, as in the scaling tables
        syncWarning:
          projectTvs.status === 'stale' ? projectTvs.warning : undefined,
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
        tvs: projectTvs,
        sinceTimestamp: postQuantum.sinceTimestamp,
        migratedAt: postQuantum.migratedAt,
        progress: postQuantum.progress ?? [],
      }
    },
  )

  const tvsOf = (entry: PostQuantumProject) => getTvsUsd(entry.tvs) ?? -1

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

/**
 * @param tracked whether the project's value is tracked and in our totals
 * @param breakdown what the reader has of it. It leaves out a tracked project
 *   that has no value in the last days, or whose sync was never recorded
 */
export function toTvs(
  tracked: boolean,
  breakdown: ProjectSevenDayTvsBreakdown | undefined,
): PostQuantumTvs {
  if (!tracked) return { status: 'untracked' }
  if (breakdown === undefined) return { status: 'unavailable' }
  const value = {
    usd: breakdown.breakdown.total,
    change7d: breakdown.change.total,
  }
  const warning = getTvsSyncWarning(breakdown.syncState)
  return warning === undefined
    ? { status: 'synced', ...value }
    : { status: 'stale', warning, ...value }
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

/** What the contracts rely on, in the order config lists primitives in. */
export function getPrimitives(
  contracts: ProjectPostQuantumContract[],
): PostQuantumPrimitive[] {
  const used = new Set(contracts.flatMap((contract) => contract.primitives))
  return POST_QUANTUM_PRIMITIVES.filter((primitive) => used.has(primitive))
}
