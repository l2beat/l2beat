import type {
  PostQuantumActionKind,
  PostQuantumPrimitive,
  ProjectPostQuantumContract,
  ProjectPostQuantumStep,
} from '@l2beat/config'
import type { FilterableEntry } from '~/components/table/filters/filterableValue'
import { listSome } from '~/pages/pqai/dashboard/listSome'
import {
  POST_QUANTUM_ACTION_ORDER,
  POST_QUANTUM_CATEGORY_LABELS,
  POST_QUANTUM_TIER_LABELS,
  type PostQuantumStatus,
} from '~/pages/pqai/dashboard/postQuantumConstants'
import { getTvsUsd, hasTrackedTvs } from '~/pages/pqai/dashboard/postQuantumTvs'
import {
  getCachedPostQuantumProjects,
  getPrimitives,
  type PostQuantumProject,
  type PostQuantumProjects,
} from './getPostQuantumProjects'

/** How many contract or mechanism lines a table tooltip spells out before "+N more". */
export const POST_QUANTUM_NAMES_SHOWN = 4

export interface PostQuantumContractGroup {
  /** Affected contracts or signers of the kind. */
  count: number
  /** The first lines of the tooltip, each with its provenance: a contract or
   *  signer per line, or for protocol upgrades an upgrade path per line, so
   *  21 verifiers behind one router read as one path rather than 21 tasks. */
  items: string[]
  /** How many such lines there are in all. */
  itemsTotal: number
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
      | 'tvs'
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

/** One step of one project: a project with several has an entry for each. */
export interface PostQuantumProgressEntry
  extends Pick<PostQuantumProject, 'slug' | 'name' | 'icon' | 'href'>,
    ProjectPostQuantumStep {
  /** The project's state today, not what the step alone achieved. */
  status: PostQuantumStatus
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
  /** Projects with tracked value secured but no recent value: `tvsByTier`
   *  has nothing of them, so its sums are short by what they hold. */
  unavailableTvsProjects: number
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
  /** Every project's steps, newest first. */
  progress: PostQuantumProgressEntry[]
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
    progress: getPostQuantumProgress(projects),
    summary: getPostQuantumSummary(projects),
  }
}

export function getPostQuantumProgress({
  affected,
  migrated,
}: PostQuantumProjects): PostQuantumProgressEntry[] {
  const toEntries = (
    projects: PostQuantumProject[],
    status: PostQuantumStatus,
  ) =>
    projects.flatMap(({ slug, name, icon, href, progress }) =>
      progress.map((step) => ({ ...step, slug, name, icon, href, status })),
    )
  return [
    ...toEntries(affected, 'vulnerable'),
    ...toEntries(migrated, 'migrated'),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

/** A project's migration path is the highest-friction one any of its
 *  contracts needs. */
export function getProjectTier(
  contracts: ProjectPostQuantumContract[],
): PostQuantumActionKind {
  return contracts.reduce<PostQuantumActionKind>(
    (highest, contract) => higherFriction(highest, contract.kind),
    'signerMigration',
  )
}

/** The one earlier in `POST_QUANTUM_ACTION_ORDER`: fail-closed, so a contract
 *  two projects classify differently counts as the harder case. */
function higherFriction(
  a: PostQuantumActionKind,
  b: PostQuantumActionKind,
): PostQuantumActionKind {
  return POST_QUANTUM_ACTION_ORDER.indexOf(a) <=
    POST_QUANTUM_ACTION_ORDER.indexOf(b)
    ? a
    : b
}

export function getPostQuantumSummary(
  projects: PostQuantumProjects,
): PostQuantumSummary {
  const kinds = new Map<string, PostQuantumActionKind>()
  for (const project of projects.affected) {
    for (const contract of project.contracts) {
      const key = contract.address.toLowerCase()
      const existing = kinds.get(key)
      kinds.set(
        key,
        existing === undefined
          ? contract.kind
          : higherFriction(existing, contract.kind),
      )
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

  let staleTvsProjects = 0
  let unavailableTvsProjects = 0
  for (const project of projects.affected) {
    for (const primitive of getPrimitives(project.contracts)) {
      projectsByPrimitive[primitive] = (projectsByPrimitive[primitive] ?? 0) + 1
    }
    const tier = getProjectTier(project.contracts)
    projectsByTier[tier]++
    tvsByTier[tier] += getTvsUsd(project.tvs) ?? 0
    if (project.tvs.status === 'stale') staleTvsProjects++
    if (project.tvs.status === 'unavailable') unavailableTvsProjects++
  }

  return {
    affectedProjects: projects.affected.length,
    affectedProjectsWithTvs: projects.affected.filter(hasTrackedTvs).length,
    migratedProjects: projects.migrated.length,
    reviewedProjects: projects.reviewedProjects,
    trackedProjects: projects.trackedProjects,
    contracts,
    projectsByTier,
    tvsByTier,
    staleTvsProjects,
    unavailableTvsProjects,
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
    tvs: project.tvs,
    primitives,
    tier,
    hasIncompletePrecompileScan: project.hasIncompletePrecompileScan,
    filterable: [
      { id: 'type', value: POST_QUANTUM_CATEGORY_LABELS[project.category] },
      ...primitives.map((value) => ({ id: 'cryptography' as const, value })),
      { id: 'migrationPath', value: POST_QUANTUM_TIER_LABELS[tier] },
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

/** `lines` are all of the kind's tooltip lines, of which the first are kept. */
function toGroup(count: number, lines: string[]): PostQuantumContractGroup {
  return {
    count,
    items: lines.slice(0, POST_QUANTUM_NAMES_SHOWN),
    itemsTotal: lines.length,
  }
}

function toUserMigrationGroup(
  contracts: ProjectPostQuantumContract[],
): PostQuantumContractGroup {
  const listed = ofKind(contracts, 'userMigration')
  return toGroup(
    listed.length,
    listed.map((c) => {
      if (c.blockedBy.length === 0) return c.name
      const more = c.blockedBy.length > 2 ? ` +${c.blockedBy.length - 2}` : ''
      return `${c.name} (pinned by ${c.blockedBy.slice(0, 2).join(', ')}${more})`
    }),
  )
}

function toProtocolUpgradeGroup(
  contracts: ProjectPostQuantumContract[],
): PostQuantumContractGroup {
  const listed = ofKind(contracts, 'protocolUpgrade')

  // Grouped by replacement mechanism `(parentAddress, field)`. A contract is
  // told apart by its address: several of one mechanism often share a name.
  const groups = new Map<
    string,
    { label: string; contracts: Map<string, string>; actors: Set<string> }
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
        group = { label, contracts: new Map(), actors: new Set() }
        groups.set(key, group)
      }
      group.contracts.set(c.address.toLowerCase(), c.name)
      for (const actor of via?.actors ?? []) group.actors.add(actor)
    }
  }

  const ordered = [...groups.values()].sort(
    (a, b) =>
      b.contracts.size - a.contracts.size || a.label.localeCompare(b.label),
  )
  return toGroup(
    listed.length,
    ordered.map((g) => {
      const names = [...new Set(g.contracts.values())]
      // Named only while that tells them apart
      const targets =
        g.contracts.size > 2 || names.length < g.contracts.size
          ? `${g.contracts.size} contracts`
          : names.join(', ')
      const actorPart =
        g.actors.size > 0 ? ` via ${listSome([...g.actors], 2)}` : ''
      const targetPart = g.label === targets ? '' : ` (${targets})`
      return `${g.label}${targetPart}${actorPart}`
    }),
  )
}

function toSignerGroup(
  contracts: ProjectPostQuantumContract[],
): PostQuantumContractGroup {
  const listed = ofKind(contracts, 'signerMigration')
  return toGroup(
    listed.length,
    listed.map((c) => {
      const label =
        c.actorType === 'eoa'
          ? 'EOA'
          : c.actorType === 'multisig'
            ? 'Multisig'
            : 'Safe'
      return `${c.name} (${label})`
    }),
  )
}

function toUnknownGroup(
  contracts: ProjectPostQuantumContract[],
): PostQuantumContractGroup {
  const listed = ofKind(contracts, 'unknown')
  return toGroup(
    listed.length,
    listed.map((c) => {
      const reason = c.unknownReasons[0]
      return reason ? `${c.name} (${reason})` : c.name
    }),
  )
}
