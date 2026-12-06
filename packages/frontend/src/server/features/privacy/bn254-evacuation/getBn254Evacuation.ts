import type { PrivacySummaryValue } from '@l2beat/config'
import { UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import {
  BN254_ADVISORY,
  reachesPastAdvisory,
} from '~/pages/privacy/bn254-evacuation/bn254Advisory'
import { getDb } from '~/server/database'
import { ps } from '~/server/projects'
import { manifest } from '~/utils/Manifest'
import { pinTvsRange } from '../../layer2s/tvs/utils/pinTvsRange'
import { getPrivacyProjects } from '../getPrivacyProjects'
import type { PrivacyProject } from '../types'
import {
  getPrivacyFlowBuckets,
  getPrivacyFlowSync,
} from '../utils/getPrivacyFlowSync'
import { BN254_BASELINE } from './bn254Baseline'
import {
  addFlows,
  type Bn254EvacuationTotals,
  type Bn254Flows,
  type Bn254ProtocolFigures,
  getBn254EvacuationTotals,
  getLatestCommonValues,
  usesBn254,
} from './bn254EvacuationStats'

export interface Bn254EvacuationProtocol extends Bn254ProtocolFigures {
  id: string
  name: string
  icon: string
  href: string
  /**
   * The onchain channel of the exit window rated on the project page. Infinite
   * means no one can change the code that holds deposits.
   */
  exitWindow: PrivacySummaryValue
}

export interface Bn254Evacuation {
  /** Sorted by value at the advisory, largest first. */
  protocols: Bn254EvacuationProtocol[]
  totals: Bn254EvacuationTotals
  /** The data point the change is measured from. */
  baselineTimestamp: number
  /** The data point every current value is from. */
  tvsTimestamp: number | undefined
  /** Where every counted flow ends, exclusive. Undefined when none count yet. */
  flowsUntil: number | undefined
}

/**
 * The privacy protocols that verify BN254 proofs and hold value we track, with
 * what they held at the advisory, what they hold now and what left since.
 */
export async function getBn254Evacuation(): Promise<Bn254Evacuation> {
  const projects = await getBn254PrivacyProjects()
  const [tvs, flows] = await Promise.all([
    getCurrentValues(projects.map((p) => p.id)),
    getFlowsSinceAdvisory(projects),
  ])

  const protocols = projects
    .map(
      (project): Bn254EvacuationProtocol => ({
        id: project.id,
        name: project.name,
        icon: manifest.getUrl(`/icons/${project.slug}.png`),
        href: `/privacy/projects/${project.slug}`,
        exitWindow: project.privacyInfo.exitWindow.channels.onchain,
        tvs: {
          atAdvisory: BN254_BASELINE.values[project.id],
          current: tvs?.values.get(project.id),
        },
        flows: hasIndexedFlows(project)
          ? (flows.byProject.get(project.id) ?? 'awaiting')
          : 'notIndexed',
      }),
    )
    .sort(
      (a, b) =>
        (b.tvs.atAdvisory ?? b.tvs.current ?? 0) -
        (a.tvs.atAdvisory ?? a.tvs.current ?? 0),
    )

  return {
    protocols,
    totals: getBn254EvacuationTotals(protocols),
    baselineTimestamp: BN254_BASELINE.timestamp,
    tvsTimestamp: tvs?.timestamp,
    flowsUntil: flows.until,
  }
}

/**
 * Privacy projects with TVS whose own proof system, or the ZK catalog entry
 * they point to, is tagged with the BN254 curve. Archived ones count too: their
 * deposits still sit behind the same proofs.
 */
async function getBn254PrivacyProjects(): Promise<PrivacyProject[]> {
  const projects = (
    await Promise.all([
      getPrivacyProjects('active'),
      getPrivacyProjects('archived'),
    ])
  )
    .flat()
    .filter((project) => project.tvsConfig !== undefined)
  const catalogIds = projects.flatMap((p) =>
    p.zkCatalogInfo ? [] : (p.privacyInfo.zkCatalogId ?? []),
  )
  const catalog =
    catalogIds.length === 0
      ? []
      : await ps.getProjects({ ids: catalogIds, select: ['zkCatalogInfo'] })

  return projects.filter((project) => {
    const zkCatalogInfo =
      project.zkCatalogInfo ??
      catalog.find((p) => p.id === project.privacyInfo.zkCatalogId)
        ?.zkCatalogInfo
    return usesBn254(zkCatalogInfo?.techStack)
  })
}

/**
 * What each project holds, at one timestamp for all. A project without a value
 * in the last week is left out, so it cannot hold the others back for good.
 */
async function getCurrentValues(projectIds: string[]) {
  const now = UnixTime.now()
  if (env.MOCK) {
    return {
      timestamp: UnixTime.toStartOf(now, 'hour'),
      values: new Map(
        projectIds.map((id) => [
          id,
          (BN254_BASELINE.values[id] ?? 1_000_000) *
            (0.8 + Math.random() * 0.2),
        ]),
      ),
    }
  }
  const rows = await getDb().tvsTokenValue.getSummedByProjectForRanges(
    projectIds,
    [pinTvsRange([now - 7 * UnixTime.DAY, now])],
    { excludeAssociatedTokens: false, excludeRwaRestrictedTokens: false },
  )
  return getLatestCommonValues(rows)
}

/**
 * zk.money v5 pays out through refunds, which its buckets do not index, so its
 * withdrawals would read as none.
 */
const PARTLY_INDEXED = ['zkmoney']

function hasIndexedFlows(project: PrivacyProject) {
  return (
    !PARTLY_INDEXED.includes(project.id) &&
    getPrivacyFlowBuckets([project]).length > 0
  )
}

/**
 * Deposits and withdrawals from the advisory's exact time up to where the
 * slowest counted bucket has reached, so a lagging one never reads as quiet.
 * A project that has not reached past the advisory is not counted yet.
 */
async function getFlowsSinceAdvisory(projects: PrivacyProject[]): Promise<{
  until: UnixTime | undefined
  byProject: Map<string, Bn254Flows>
}> {
  const indexed = projects.filter(hasIndexedFlows)

  if (env.MOCK) {
    return {
      until: UnixTime.toStartOf(UnixTime.now(), 'hour'),
      byProject: new Map(indexed.map((p) => [p.id, getMockFlows()])),
    }
  }

  const db = getDb()
  const records = await db.syncMetadata.getByFeatureAndIds(
    'privacy',
    getPrivacyFlowBuckets(indexed).map((bucket) => bucket.id),
  )
  const counted = indexed.flatMap((project) => {
    const sync = getPrivacyFlowSync(getPrivacyFlowBuckets([project]), records)
    return sync && reachesPastAdvisory(sync.slowest)
      ? { id: project.id, until: sync.slowest }
      : []
  })
  if (counted.length === 0) return { until: undefined, byProject: new Map() }

  const until = UnixTime(Math.min(...counted.map((p) => p.until)))
  const byProject = new Map<string, Bn254Flows>(
    counted.map((p) => [p.id, NO_FLOWS]),
  )
  const rows = await db.privacyFlowEvent.getBucketedByProjectIds(
    counted.map((p) => p.id),
    BN254_ADVISORY.timestamp,
    until,
    'day',
  )
  for (const row of rows) {
    byProject.set(
      row.projectId,
      addFlows(byProject.get(row.projectId), {
        depositsUsd: row.depositValueUsd,
        depositsCount: row.depositCount,
        withdrawalsUsd: row.withdrawalValueUsd,
        withdrawalsCount: row.withdrawalCount,
      }),
    )
  }
  return { until, byProject }
}

const NO_FLOWS: Bn254Flows = {
  depositsUsd: 0,
  depositsCount: 0,
  withdrawalsUsd: 0,
  withdrawalsCount: 0,
}

function getMockFlows(): Bn254Flows {
  const withdrawalsCount = Math.round(Math.random() * 500)
  const depositsCount = Math.round(Math.random() * 50)
  return {
    withdrawalsCount,
    withdrawalsUsd: withdrawalsCount * (Math.random() * 9000 + 1000),
    depositsCount,
    depositsUsd: depositsCount * (Math.random() * 9000 + 1000),
  }
}
