import type {
  Project,
  ProjectScalingStage,
  ProjectZkCatalogInfo,
  TableReadyValue,
} from '@l2beat/config'
import type { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { getRowBackgroundColor } from '~/components/table/utils/rowType'
import type { SevenDayTvsBreakdown } from '~/server/features/layer2s/tvs/get7dTvsBreakdown'
import { getTvsSyncWarning } from '~/server/features/layer2s/tvs/utils/syncStatus'
import type { CommonProjectEntry } from '~/server/features/utils/getCommonProjectEntry'
import { getUnderReviewStatus } from '~/utils/project/underReview'

/**
 * Who depends on the BN254 curve, read from the ZK Catalog's curve tags and
 * the projects each catalogued proof system secures. Nothing here assesses
 * the curve: the page lists what rests on it and repeats the assessments
 * ETHBEAT already publishes for those projects.
 */

export type Bn254ZkCatalogProject = Project<
  'zkCatalogInfo',
  'archivedAt' | 'privacyInfo'
>

export type Bn254LinkedProject = Project<
  'statuses',
  | 'archivedAt'
  | 'daBridge'
  | 'privacyInfo'
  | 'scalingInfo'
  | 'scalingRisks'
  | 'scalingStage'
>

export interface Bn254ProverRef {
  id: ProjectId
  name: string
  href: string
  usesBn254: boolean
}

export interface Bn254TvsValue {
  /** Undefined when ETHBEAT tracks no value for the project. */
  value: number | undefined
  syncWarning: string | undefined
}

interface Bn254EntryBase
  extends Pick<
    CommonProjectEntry,
    'id' | 'slug' | 'name' | 'icon' | 'backgroundColor' | 'statuses'
  > {
  href: string
  provers: Bn254ProverRef[]
  tvs: Bn254TvsValue
}

export interface Bn254PrivacyEntry extends Bn254EntryBase {
  /** The onchain channel of the exit window: who can change the contracts that hold deposits, and how fast. */
  onchainExitWindow: TableReadyValue
  /** The privacy rating against an adversary who can break elliptic-curve cryptography. */
  ellipticCurveBreak: TableReadyValue | undefined
}

export interface Bn254ScalingEntry extends Bn254EntryBase {
  isAppchain: boolean
  stage: ProjectScalingStage
  stateValidation: TableReadyValue | undefined
  /** Seconds a proven state root waits before withdrawals can use it. */
  executionDelay: number | undefined
  proposerFailure: TableReadyValue | undefined
  exitWindow: TableReadyValue | undefined
}

export interface Bn254ProverEntry {
  id: ProjectId
  slug: string
  name: string
  icon: string
  href: string
  curves: string[]
  /** Undefined when ETHBEAT tracks no value for any project it secures. */
  tvs: number | undefined
  numberOfProjects: number
}

export interface Bn254BucketTotal {
  tvs: number
  projects: number
}

export interface Bn254Exposure {
  /** Privacy protocols whose deposits no one can move or freeze onchain. */
  immutablePrivacy: Bn254PrivacyEntry[]
  /** Privacy protocols where someone can change the contracts that hold deposits. */
  upgradeablePrivacy: Bn254PrivacyEntry[]
  scaling: Bn254ScalingEntry[]
  /** Catalogued proof systems with no BN254 step, for contrast. */
  otherProvers: Bn254ProverEntry[]
  totals: {
    immutablePrivacy: Bn254BucketTotal
    upgradeablePrivacy: Bn254BucketTotal
    scaling: Bn254BucketTotal
    all: Bn254BucketTotal
    /** Projects counted in the totals whose value data is out of date. */
    staleProjects: number
  }
}

export function buildBn254Exposure({
  zkCatalogProjects,
  linkedProjects,
  tvs,
  at,
  getIcon,
}: {
  zkCatalogProjects: Bn254ZkCatalogProject[]
  /** Every project, archived ones included, so links to them can be dropped. */
  linkedProjects: Bn254LinkedProject[]
  tvs: SevenDayTvsBreakdown
  /** Links to the ZK Catalog count only while live at this time. */
  at: UnixTime
  getIcon: (slug: string) => string
}): Bn254Exposure {
  const projectsById = new Map(linkedProjects.map((p) => [p.id, p]))
  const provers = zkCatalogProjects.filter((p) => !p.archivedAt)

  // Every live project each prover secures, a DA bridge standing for the
  // projects that use it, as on the ZK Catalog.
  const securedBy = new Map<ProjectId, Bn254ZkCatalogProject[]>()
  const otherProvers: Bn254ProverEntry[] = []
  for (const prover of provers) {
    const secured = new Set<ProjectId>()
    for (const link of prover.zkCatalogInfo.projectsForTvs ?? []) {
      if (link.sinceTimestamp > at) continue
      if (link.untilTimestamp !== undefined && link.untilTimestamp < at) {
        continue
      }
      const project = projectsById.get(link.projectId)
      if (!project) continue
      const ids = project.daBridge
        ? project.daBridge.usedIn.map((p) => p.id)
        : [project.id]
      for (const id of ids) secured.add(id)
    }
    // A project proven by a catalogued system that is not (yet) in its TVS
    // links still depends on it.
    for (const project of linkedProjects) {
      if (project.scalingInfo?.proofSystem?.zkCatalogIds?.includes(prover.id)) {
        secured.add(project.id)
      }
    }
    // A privacy protocol that names its proof system.
    for (const project of linkedProjects) {
      if (project.privacyInfo?.zkCatalogId === prover.id) {
        secured.add(project.id)
      }
    }
    // A catalogued privacy protocol is its own proof system.
    if (prover.privacyInfo) secured.add(prover.id)

    const live = [...secured].filter((id) => {
      const project = projectsById.get(id)
      return project !== undefined && !project.archivedAt
    })
    for (const id of live) {
      securedBy.set(id, [...(securedBy.get(id) ?? []), prover])
    }

    if (usesBn254(prover.zkCatalogInfo)) continue
    otherProvers.push({
      id: prover.id,
      slug: prover.slug,
      name: prover.name,
      icon: getIcon(prover.slug),
      href: `/zk-catalog/${prover.slug}`,
      curves: getCurves(prover.zkCatalogInfo),
      tvs: sumTracked(live.map((id) => getTvs(tvs, id).value)),
      numberOfProjects: live.length,
    })
  }

  const immutablePrivacy: Bn254PrivacyEntry[] = []
  const upgradeablePrivacy: Bn254PrivacyEntry[] = []
  const scaling: Bn254ScalingEntry[] = []

  for (const [id, by] of securedBy) {
    if (!by.some((p) => usesBn254(p.zkCatalogInfo))) continue
    const project = projectsById.get(id)
    if (!project) continue

    if (project.privacyInfo) {
      const onchain = project.privacyInfo.exitWindow.channels.onchain
      const futureAdversary =
        project.privacyInfo.adversaries.cells.futureAdversary
      const entry: Bn254PrivacyEntry = {
        ...getEntryBase(
          project,
          `/privacy/projects/${project.slug}`,
          by,
          tvs,
          getIcon,
        ),
        onchainExitWindow: onchain,
        ellipticCurveBreak: futureAdversary && {
          value: futureAdversary.value,
          sentiment: futureAdversary.sentiment,
          description: futureAdversary.exposureShort,
        },
      }
      if (isImmutableOnchain(onchain)) {
        immutablePrivacy.push(entry)
      } else {
        upgradeablePrivacy.push(entry)
      }
      continue
    }

    if (!project.scalingInfo) continue
    const risks = project.scalingRisks?.self
    scaling.push({
      ...getEntryBase(
        project,
        `/layer2s/projects/${project.slug}`,
        by,
        tvs,
        getIcon,
      ),
      isAppchain: project.scalingInfo.capability === 'appchain',
      stage: project.scalingStage ?? { stage: 'NotApplicable' },
      stateValidation: risks?.stateValidation,
      executionDelay: risks?.stateValidation.executionDelay,
      proposerFailure: risks?.proposerFailure,
      exitWindow: risks?.exitWindow,
    })
  }

  for (const list of [immutablePrivacy, upgradeablePrivacy, scaling]) {
    list.sort(compareEntries)
  }

  const bucketTotal = (entries: Bn254EntryBase[]): Bn254BucketTotal => ({
    tvs: entries.reduce((sum, e) => sum + (e.tvs.value ?? 0), 0),
    projects: entries.length,
  })
  const all = [...immutablePrivacy, ...upgradeablePrivacy, ...scaling]

  const byTvs = (a: Bn254ProverEntry, b: Bn254ProverEntry) =>
    (b.tvs ?? -1) - (a.tvs ?? -1) || a.name.localeCompare(b.name)

  return {
    immutablePrivacy,
    upgradeablePrivacy,
    scaling,
    otherProvers: otherProvers
      .filter((p) => p.numberOfProjects > 0)
      .sort(byTvs),
    totals: {
      immutablePrivacy: bucketTotal(immutablePrivacy),
      upgradeablePrivacy: bucketTotal(upgradeablePrivacy),
      scaling: bucketTotal(scaling),
      all: bucketTotal(all),
      staleProjects: all.filter((e) => e.tvs.syncWarning !== undefined).length,
    },
  }
}

/**
 * The onchain exit window is infinite and green only when no one can move
 * deposits or block withdrawals: no upgrade, pause or verifier swap reaches
 * funds already in the contracts.
 */
function isImmutableOnchain(onchain: TableReadyValue) {
  return onchain.value === 'Infinite' && onchain.sentiment === 'good'
}

function getEntryBase(
  project: Bn254LinkedProject,
  href: string,
  by: Bn254ZkCatalogProject[],
  tvs: SevenDayTvsBreakdown,
  getIcon: (slug: string) => string,
): Bn254EntryBase {
  const statuses = {
    yellowWarning: project.statuses.yellowWarning,
    redWarning: project.statuses.redWarning,
    emergencyWarning: project.statuses.emergencyWarning,
    underReview: getUnderReviewStatus({
      isUnderReview: !!project.statuses.reviewStatus,
      impactfulChange: false,
    }),
  }
  const projectTvs = getTvs(tvs, project.id)
  return {
    id: project.id,
    slug: project.slug,
    name: project.name,
    icon: getIcon(project.slug),
    href,
    backgroundColor: getRowBackgroundColor(statuses),
    statuses: { ...statuses, syncWarning: projectTvs.syncWarning },
    provers: by
      .map((prover) => ({
        id: prover.id,
        name: prover.name,
        href: `/zk-catalog/${prover.slug}`,
        usesBn254: usesBn254(prover.zkCatalogInfo),
      }))
      // BN254 provers first, so the column leads with what the page is about.
      .sort(
        (a, b) =>
          Number(b.usesBn254) - Number(a.usesBn254) ||
          a.name.localeCompare(b.name),
      ),
    tvs: projectTvs,
  }
}

function sumTracked(values: (number | undefined)[]): number | undefined {
  const tracked = values.filter((value) => value !== undefined)
  if (tracked.length === 0) return undefined
  return tracked.reduce((sum, value) => sum + value, 0)
}

function getTvs(tvs: SevenDayTvsBreakdown, id: ProjectId): Bn254TvsValue {
  const project = tvs.projects[id]
  return {
    value: project?.breakdown.total,
    syncWarning: getTvsSyncWarning(project?.syncState),
  }
}

function compareEntries(a: Bn254EntryBase, b: Bn254EntryBase) {
  return (
    (b.tvs.value ?? -1) - (a.tvs.value ?? -1) || a.name.localeCompare(b.name)
  )
}

const BN254_TAG_ID = 'BN254'

function usesBn254(info: ProjectZkCatalogInfo): boolean {
  return getCurveTags(info).some((tag) => tag.id === BN254_TAG_ID)
}

function getCurves(info: ProjectZkCatalogInfo): string[] {
  return [...new Set(getCurveTags(info).map((tag) => tag.name))]
}

function getCurveTags(info: ProjectZkCatalogInfo) {
  const { zkVM = [], finalWrap = [], snark = [] } = info.techStack
  return [...zkVM, ...finalWrap, ...snark].filter((tag) => tag.type === 'curve')
}
