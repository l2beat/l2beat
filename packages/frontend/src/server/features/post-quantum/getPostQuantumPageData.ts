import type {
  PostQuantumActionKind,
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
  type PostQuantumProject,
  type PostQuantumProjects,
} from './getPostQuantumProjects'

/** How many contract or mechanism lines a table tooltip spells out before "+N more". */
export const POST_QUANTUM_NAMES_SHOWN = 4

/** Strict fail-closed priority when a shared contract is classified differently
 *  across projects, and when choosing a project's highest-friction tier. */
const KIND_PRIORITY: Record<PostQuantumActionKind, number> = {
  userMigration: 3,
  unknown: 2,
  protocolUpgrade: 1,
  signerMigration: 0,
}

export interface PostQuantumContractGroup {
  count: number
  /** Distinct replacement mechanisms (when `kind === 'protocolUpgrade'`), so
   *  21 verifiers behind one router read as 1 mechanism rather than 21 tasks. */
  mechanismCount?: number
  /** First few contract names or grouped mechanism labels for tooltips. */
  names: string[]
  /** Optional concise provenance lines (replacement path, blocking root, or unknown reason). */
  details?: string[]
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
  tier: PostQuantumActionKind
  hasIncompletePrecompileScan: boolean
  userMigration: PostQuantumContractGroup
  protocolUpgrade: PostQuantumContractGroup
  signers: PostQuantumContractGroup
  unknown: PostQuantumContractGroup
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
  /** Affected contracts and signers by action bucket. Shared contracts use
   *  the highest-friction classification across projects (fail-closed). */
  contracts: Record<PostQuantumActionKind, number>
  /** Affected projects grouped by highest-friction remaining blocker. */
  projectsByTier: Record<PostQuantumActionKind, number>
  /** Current tracked TVS grouped by each project's highest-friction blocker. */
  tvsByTier: Record<PostQuantumActionKind, number>
  /** Projects in `tvsByTier` whose value stopped updating: the sums then hold
   *  their last known values. */
  staleTvsProjects: number
  /** Affected projects with a contract that relies on the cryptography. A
   *  project counts under each one it uses, so these add up to more than
   *  `affectedProjects`. */
  projectsByPrimitive: Partial<Record<PostQuantumPrimitive, number>>
  /** Affected projects proven to require user migration / redeployment. */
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

export function getProjectTier(
  contracts: ProjectPostQuantumContract[],
): PostQuantumActionKind {
  let highest: PostQuantumActionKind = 'signerMigration'
  for (const contract of contracts) {
    if (KIND_PRIORITY[contract.kind] > KIND_PRIORITY[highest]) {
      highest = contract.kind
    }
  }
  return highest
}

export function getPostQuantumSummary(
  projects: PostQuantumProjects,
): PostQuantumSummary {
  // Fail-closed global tie-breaker: userMigration > unknown > protocolUpgrade > signerMigration
  const kinds = new Map<string, PostQuantumActionKind>()
  for (const project of projects.affected) {
    for (const contract of project.contracts) {
      const key = contract.address.toLowerCase()
      const existing = kinds.get(key)
      if (
        existing === undefined ||
        KIND_PRIORITY[contract.kind] > KIND_PRIORITY[existing]
      ) {
        kinds.set(key, contract.kind)
      }
    }
  }
  const contracts: Record<PostQuantumActionKind, number> = {
    userMigration: 0,
    unknown: 0,
    protocolUpgrade: 0,
    signerMigration: 0,
  }
  for (const kind of kinds.values()) contracts[kind]++

  const projectsByPrimitive: Partial<Record<PostQuantumPrimitive, number>> = {}
  const projectsByTier: Record<PostQuantumActionKind, number> = {
    userMigration: 0,
    unknown: 0,
    protocolUpgrade: 0,
    signerMigration: 0,
  }
  const tvsByTier: Record<PostQuantumActionKind, number> = {
    userMigration: 0,
    unknown: 0,
    protocolUpgrade: 0,
    signerMigration: 0,
  }

  const excluded = new Set(env.EXCLUDED_TVS_PROJECTS ?? [])
  let staleTvsProjects = 0
  for (const project of projects.affected) {
    for (const primitive of getPrimitives(project.contracts)) {
      projectsByPrimitive[primitive] = (projectsByPrimitive[primitive] ?? 0) + 1
    }
    const tier = getProjectTier(project.contracts)
    projectsByTier[tier]++
    if (isIncludedInPostQuantumTvs(project, excluded) && project.tvsUsd) {
      tvsByTier[tier] += project.tvsUsd
      if (project.statuses?.syncWarning) staleTvsProjects++
    }
  }

  return {
    affectedProjects: projects.affected.length,
    affectedProjectsWithTvs: projects.affected.filter((p) =>
      isIncludedInPostQuantumTvs(p, excluded),
    ).length,
    migratedProjects: projects.migrated.length,
    reviewedProjects: projects.reviewedProjects,
    trackedProjects: projects.trackedProjects,
    contracts,
    projectsByTier,
    tvsByTier,
    staleTvsProjects,
    projectsByPrimitive,
    projectsNeedingRedeploy: projectsByTier.userMigration,
  }
}

function toEntry(project: PostQuantumProject): PostQuantumEntry {
  const primitives = getPrimitives(project.contracts)
  const tier = getProjectTier(project.contracts)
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
    tier,
    hasIncompletePrecompileScan: project.hasIncompletePrecompileScan,
    filterable: [
      { id: 'type', value: POST_QUANTUM_CATEGORY_LABELS[project.category] },
      ...primitives.map((value) => ({ id: 'cryptography' as const, value })),
    ],
    userMigration: toUserMigrationGroup(project.contracts),
    protocolUpgrade: toProtocolUpgradeGroup(project.contracts),
    signers: toSignerGroup(project.contracts),
    unknown: toUnknownGroup(project.contracts),
  }
}

type ContractOfKind<K extends PostQuantumActionKind> = Extract<
  ProjectPostQuantumContract,
  { kind: K }
>

function ofKind<K extends PostQuantumActionKind>(
  contracts: ProjectPostQuantumContract[],
  kind: K,
): ContractOfKind<K>[] {
  return contracts.filter(
    (contract): contract is ContractOfKind<K> => contract.kind === kind,
  )
}

function firstNames(contracts: ProjectPostQuantumContract[]): string[] {
  return contracts.slice(0, POST_QUANTUM_NAMES_SHOWN).map((c) => c.name)
}

function toUserMigrationGroup(
  contracts: ProjectPostQuantumContract[],
): PostQuantumContractGroup {
  const listed = ofKind(contracts, 'userMigration')
  return {
    count: listed.length,
    names: firstNames(listed),
    details: listed.slice(0, POST_QUANTUM_NAMES_SHOWN).map((c) => {
      if (c.blockedBy.length === 0) return c.name
      const more = c.blockedBy.length > 2 ? ` +${c.blockedBy.length - 2}` : ''
      return `${c.name} (pinned by ${c.blockedBy.slice(0, 2).join(', ')}${more})`
    }),
  }
}

function toProtocolUpgradeGroup(
  contracts: ProjectPostQuantumContract[],
): PostQuantumContractGroup {
  const listed = ofKind(contracts, 'protocolUpgrade')
  if (listed.length === 0) {
    return { count: 0, mechanismCount: 0, names: [] }
  }

  // Group by replacement mechanism `(parentAddress, field)` so 21 verifiers
  // behind one router read as one work item rather than 21 separate tasks.
  const groups = new Map<
    string,
    { label: string; contracts: string[]; actors: Set<string> }
  >()
  for (const c of listed) {
    const vias = c.replacedVia.length > 0 ? c.replacedVia : [undefined]
    for (const via of vias) {
      const key = via
        ? `${via.parentAddress.toLowerCase()}::${via.field ?? 'upgrade'}`
        : c.address.toLowerCase()
      const label = via
        ? via.field
          ? `${via.parentName}.${via.field}`
          : `${via.parentName} upgrade`
        : c.name
      let group = groups.get(key)
      if (!group) {
        group = { label, contracts: [], actors: new Set() }
        groups.set(key, group)
      }
      if (!group.contracts.includes(c.name)) {
        group.contracts.push(c.name)
      }
      for (const actor of via?.actors ?? []) group.actors.add(actor)
    }
  }

  const ordered = [...groups.values()].sort(
    (a, b) =>
      b.contracts.length - a.contracts.length || a.label.localeCompare(b.label),
  )
  const details = ordered.slice(0, POST_QUANTUM_NAMES_SHOWN).map((g) => {
    const targetSummary =
      g.contracts.length > 2
        ? `${g.contracts.length} contracts`
        : g.contracts.join(', ')
    const actorList = [...g.actors].slice(0, 2)
    const actorPart = actorList.length > 0 ? ` via ${actorList.join(', ')}` : ''
    const targetPart = g.label === targetSummary ? '' : ` (${targetSummary})`
    return `${g.label}${targetPart}${actorPart}`
  })

  return {
    count: listed.length,
    mechanismCount: ordered.length,
    names: firstNames(listed),
    details,
  }
}

function toSignerGroup(
  contracts: ProjectPostQuantumContract[],
): PostQuantumContractGroup {
  const listed = ofKind(contracts, 'signerMigration')
  return {
    count: listed.length,
    names: firstNames(listed),
    details: listed
      .slice(0, POST_QUANTUM_NAMES_SHOWN)
      .map((c) => `${c.name} (${c.actorType === 'eoa' ? 'EOA' : 'Safe'})`),
  }
}

function toUnknownGroup(
  contracts: ProjectPostQuantumContract[],
): PostQuantumContractGroup {
  const listed = ofKind(contracts, 'unknown')
  return {
    count: listed.length,
    names: firstNames(listed),
    details: listed.slice(0, POST_QUANTUM_NAMES_SHOWN).map((c) => {
      const reason = c.unknownReasons[0]
      return reason ? `${c.name} (${reason})` : c.name
    }),
  }
}
