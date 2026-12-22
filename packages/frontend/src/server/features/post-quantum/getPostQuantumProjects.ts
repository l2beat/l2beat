import {
  getPostQuantumMilestones,
  POST_QUANTUM_PRIMITIVES,
  type PostQuantumPrimitive,
  type Project,
  type ProjectPostQuantumContract,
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
import {
  getPostQuantumProgress,
  getPostQuantumStatus,
  type PostQuantumProgressEntry,
  type PostQuantumProgressSource,
} from './getPostQuantumProgress'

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
}

export interface PostQuantumProjects {
  /** Still relying on affected contracts, by value secured. */
  affected: PostQuantumProject[]
  /** Once affected, now without any affected contract, newest first. */
  migrated: PostQuantumProject[]
  /** The steps reviewed projects took off the cryptography, newest first. */
  progress: PostQuantumProgressEntry[]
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
  | 'discoveryInfo'
>

interface Placement extends Pick<PostQuantumProject, 'category' | 'href'> {
  /** Whether the project's page lists its discovery updates, so a link to
   *  one of them leads somewhere. */
  hasUpdates: boolean
}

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
      'discoveryInfo',
      'milestones',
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
  const listed = reviewed.map(
    ({ project, placement, postQuantum }): PostQuantumProgressSource => {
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
      const entry: PostQuantumProject = {
        id: project.id,
        slug: project.slug,
        name: project.name,
        icon: manifest.getUrl(`/icons/${project.slug}.png`),
        backgroundColor: getRowBackgroundColor(statuses),
        statuses,
        category: placement.category,
        href: placement.href,
        contracts: postQuantum.contracts,
        hasIncompletePrecompileScan:
          postQuantum.hasIncompletePrecompileScan ?? false,
        tvs: projectTvs,
        sinceTimestamp: postQuantum.sinceTimestamp,
        migratedAt: postQuantum.migratedAt,
      }
      return {
        project: entry,
        milestones: getPostQuantumMilestones(project),
        hasUpdates: placement.hasUpdates,
      }
    },
  )
  const entries = listed.map(({ project }) => project)

  const tvsOf = (entry: PostQuantumProject) => getTvsUsd(entry.tvs) ?? -1

  return {
    affected: entries
      .filter((e) => getPostQuantumStatus(e) === 'vulnerable')
      .sort((a, b) => tvsOf(b) - tvsOf(a) || a.name.localeCompare(b.name)),
    migrated: entries
      .filter((e) => getPostQuantumStatus(e) === 'migrated')
      .sort((a, b) => (b.migratedAt ?? 0) - (a.migratedAt ?? 0)),
    // From every reviewed project, also one in neither list above: a step
    // it took must not vanish because its migration cannot be confirmed.
    progress: getPostQuantumProgress(listed),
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

/** `hasUpdates` follows what each kind of project page does with the
 *  project's discovery updates: see `getL2ProjectEntry` and
 *  `getDefiProjectEntry`; privacy and interop pages always list them. */
function getPlacement(project: PlacedProject): Placement | undefined {
  if (project.scalingInfo) {
    return {
      category: 'layer2s',
      href: `/layer2s/projects/${project.slug}`,
      hasUpdates: !!project.discoveryInfo?.hasDiscoUi,
    }
  }
  if (project.privacyInfo) {
    return {
      category: 'privacy',
      href: `/privacy/projects/${project.slug}`,
      hasUpdates: true,
    }
  }
  if (project.interopConfig) {
    return {
      category: 'interop',
      href: `/interop/protocols/${project.slug}`,
      hasUpdates: true,
    }
  }
  if (project.defiInfo) {
    return hasDefiProjectPage(project)
      ? {
          category: 'defi',
          href: `/defi/projects/${project.slug}`,
          hasUpdates: env.CLIENT_SIDE_OSSIFICATION_ENABLED,
        }
      : { category: 'defi', hasUpdates: false }
  }
}

/** What the contracts rely on, in the order config lists primitives in. */
export function getPrimitives(
  contracts: ProjectPostQuantumContract[],
): PostQuantumPrimitive[] {
  const used = new Set(contracts.flatMap((contract) => contract.primitives))
  return POST_QUANTUM_PRIMITIVES.filter((primitive) => used.has(primitive))
}
