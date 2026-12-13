import type {
  PostQuantumPrimitive,
  ProjectPostQuantumContract,
} from '@l2beat/config'
import type { FilterableEntry } from '~/components/table/filters/filterableValue'
import { env } from '~/env'
import { POST_QUANTUM_CATEGORY_LABELS } from '~/pages/pqai/dashboard/postQuantumConstants'
import {
  getCachedPostQuantumProjects,
  getPrimitives,
  isIncludedInPostQuantumTvs,
  type PostQuantumContractKind,
  type PostQuantumProject,
  type PostQuantumProjects,
} from './getPostQuantumProjects'

/** How many contract names a table tooltip spells out before "+N more". */
export const POST_QUANTUM_NAMES_SHOWN = 4

export interface PostQuantumContractGroup {
  count: number
  /** The first few names; the markdown page has all of them. */
  names: string[]
}

export interface PostQuantumEntry
  extends Pick<
      PostQuantumProject,
      | 'slug'
      | 'name'
      | 'icon'
      | 'backgroundColor'
      | 'statuses'
      | 'href'
      | 'category'
      | 'tvsUsd'
      | 'tvsChange7d'
    >,
    FilterableEntry {
  primitives: PostQuantumPrimitive[]
  notUpgradeable: PostQuantumContractGroup
  upgradeable: PostQuantumContractGroup
  safes: PostQuantumContractGroup
}

export interface PostQuantumMigratedEntry
  extends Pick<PostQuantumProject, 'slug' | 'name' | 'icon' | 'href'> {
  migratedAt: number
}

export interface PostQuantumSummary {
  affectedProjects: number
  /** Affected projects included in the TVS chart (tracked TVS and not excluded). */
  affectedProjectsWithTvs: number
  migratedProjects: number
  /** Reviewed projects (with a pq.json), whether affected, migrated, or unaffected. */
  reviewedProjects: number
  /** Active projects of the kinds the dashboard covers, reviewed or not. */
  trackedProjects: number
  /** Affected contracts by kind. One that several projects share counts once. */
  contracts: Record<PostQuantumContractKind, number>
  /** Affected projects with a contract that relies on the cryptography. A
   *  project counts under each one it uses, so these add up to more than
   *  `affectedProjects`. */
  projectsByPrimitive: Partial<Record<PostQuantumPrimitive, number>>
  /** Affected projects with a contract a fix has to redeploy. */
  projectsNeedingRedeploy: number
}

export interface PostQuantumPageData {
  entries: PostQuantumEntry[]
  migrated: PostQuantumMigratedEntry[]
  summary: PostQuantumSummary
}

export async function getPostQuantumPageData(): Promise<PostQuantumPageData> {
  return toPageData(await getCachedPostQuantumProjects())
}

export function toPageData(projects: PostQuantumProjects): PostQuantumPageData {
  return {
    entries: projects.affected.map(toEntry),
    migrated: projects.migrated.map((p) => ({
      slug: p.slug,
      name: p.name,
      icon: p.icon,
      href: p.href,
      migratedAt: p.migratedAt ?? 0,
    })),
    summary: getPostQuantumSummary(projects),
  }
}

export function getPostQuantumSummary(
  projects: PostQuantumProjects,
): PostQuantumSummary {
  const kinds = new Map<string, PostQuantumContractKind>()
  for (const project of projects.affected) {
    for (const contract of project.contracts) {
      const key = contract.address.toLowerCase()
      // A project that can upgrade a shared contract makes it upgradeable.
      if (kinds.get(key) !== 'upgradeable') kinds.set(key, contract.kind)
    }
  }
  const contracts = { notUpgradeable: 0, upgradeable: 0, safe: 0 }
  for (const kind of kinds.values()) contracts[kind]++

  const projectsByPrimitive: Partial<Record<PostQuantumPrimitive, number>> = {}
  for (const project of projects.affected) {
    for (const primitive of getPrimitives(project.contracts)) {
      projectsByPrimitive[primitive] = (projectsByPrimitive[primitive] ?? 0) + 1
    }
  }

  const excluded = new Set(env.EXCLUDED_TVS_PROJECTS ?? [])
  return {
    affectedProjects: projects.affected.length,
    affectedProjectsWithTvs: projects.affected.filter((p) =>
      isIncludedInPostQuantumTvs(p, excluded),
    ).length,
    migratedProjects: projects.migrated.length,
    reviewedProjects:
      projects.reviewedProjects ??
      projects.affected.length + projects.migrated.length,
    trackedProjects: projects.trackedProjects,
    contracts,
    projectsByPrimitive,
    projectsNeedingRedeploy: projects.affected.filter((p) =>
      p.contracts.some((c) => c.kind === 'notUpgradeable'),
    ).length,
  }
}

function toEntry(project: PostQuantumProject): PostQuantumEntry {
  const primitives = getPrimitives(project.contracts)
  return {
    slug: project.slug,
    name: project.name,
    icon: project.icon,
    backgroundColor: project.backgroundColor,
    statuses: project.statuses,
    href: project.href,
    category: project.category,
    tvsUsd: project.tvsUsd,
    tvsChange7d: project.tvsChange7d,
    primitives,
    filterable: [
      { id: 'type', value: POST_QUANTUM_CATEGORY_LABELS[project.category] },
      ...primitives.map((value) => ({ id: 'cryptography' as const, value })),
    ],
    notUpgradeable: toGroup(project.contracts, 'notUpgradeable'),
    upgradeable: toGroup(project.contracts, 'upgradeable'),
    safes: toGroup(project.contracts, 'safe'),
  }
}

function toGroup(
  contracts: ProjectPostQuantumContract[],
  kind: PostQuantumContractKind,
): PostQuantumContractGroup {
  const ofKind = contracts.filter((c) => c.kind === kind)
  return {
    count: ofKind.length,
    names: ofKind.slice(0, POST_QUANTUM_NAMES_SHOWN).map((c) => c.name),
  }
}
