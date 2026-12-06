import type { PrivacySummaryValue } from '@l2beat/config'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { BN254_ADVISORY } from '~/pages/privacy/bn254-evacuation/bn254Advisory'
import { getDb } from '~/server/database'
import { ps } from '~/server/projects'
import { manifest } from '~/utils/Manifest'
import { getTvsChartByProjects } from '../../tvs/getTvsChartByProjects'
import { getPrivacyProjects } from '../getPrivacyProjects'
import type { PrivacyProject } from '../types'
import {
  getPrivacyFlowBuckets,
  getPrivacyFlowSync,
} from '../utils/getPrivacyFlowSync'
import {
  type Bn254EvacuationTotals,
  type Bn254ProtocolFlows,
  getBn254EvacuationTotals,
  getTvsSinceAdvisory,
  usesBn254,
} from './bn254EvacuationStats'

export interface Bn254EvacuationProtocol {
  id: string
  slug: string
  name: string
  icon: string
  href: string
  /**
   * The onchain channel of the exit window rated on the project page. Infinite
   * means no one can change the code that holds deposits.
   */
  exitWindow: PrivacySummaryValue
  tvs: { atAdvisory: number | undefined; current: number | undefined }
  /** Undefined when the protocol's deposits and withdrawals are not indexed. */
  flows: Bn254ProtocolFlows | undefined
}

export interface Bn254Evacuation {
  /** Sorted by value at the advisory, largest first. */
  protocols: Bn254EvacuationProtocol[]
  totals: Bn254EvacuationTotals
  /** The TVS data point the change is measured from, at or before the advisory. */
  tvsBaselineTimestamp: number | undefined
  tvsLatestTimestamp: number | undefined
}

/**
 * The privacy protocols that verify BN254 proofs and hold value we track, with
 * what they held at the advisory, what they hold now and what left since.
 */
export async function getBn254Evacuation(): Promise<Bn254Evacuation> {
  const projects = await getBn254PrivacyProjects()
  const projectIds = projects.map((p) => p.id)
  const advisoryTimestamp = BN254_ADVISORY.timestamp

  // A day before the advisory, so the range always has a point before it.
  const from = UnixTime.toStartOf(advisoryTimestamp, 'day') - UnixTime.DAY
  const [tvsChart, flows] = await Promise.all([
    getTvsChartByProjects({ projectIds, range: [from, UnixTime.now()] }),
    getFlowsSinceAdvisory(projects, advisoryTimestamp),
  ])
  const tvs = getTvsSinceAdvisory(tvsChart.chart, projectIds, advisoryTimestamp)

  const protocols = projects
    .map(
      (project): Bn254EvacuationProtocol => ({
        id: project.id,
        slug: project.slug,
        name: project.name,
        icon: manifest.getUrl(`/icons/${project.slug}.png`),
        href: `/privacy/projects/${project.slug}`,
        exitWindow: project.privacyInfo.exitWindow.channels.onchain,
        tvs: tvs.byProject[project.id] ?? {
          atAdvisory: undefined,
          current: undefined,
        },
        flows: flows.get(project.id),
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
    tvsBaselineTimestamp: tvs.baselineTimestamp,
    tvsLatestTimestamp: tvs.latestTimestamp,
  }
}

/**
 * Active privacy projects with TVS whose own proof system, or the ZK catalog
 * entry they point to, is tagged with the BN254 curve.
 */
async function getBn254PrivacyProjects(): Promise<PrivacyProject[]> {
  const projects = (await getPrivacyProjects()).filter(
    (project) => project.tvsConfig !== undefined,
  )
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
 * Deposits and withdrawals from the advisory's exact time up to where all of
 * a protocol's indexed buckets have reached, so a lagging bucket never reads as
 * a quiet one.
 */
async function getFlowsSinceAdvisory(
  projects: PrivacyProject[],
  advisoryTimestamp: number,
): Promise<Map<string, Bn254ProtocolFlows>> {
  const result = new Map<string, Bn254ProtocolFlows>()
  const indexed = projects.filter(
    (project) => getPrivacyFlowBuckets([project]).length > 0,
  )
  if (indexed.length === 0) return result

  if (env.MOCK) {
    for (const project of indexed) {
      const withdrawalsCount = Math.round(Math.random() * 500)
      const depositsCount = Math.round(Math.random() * 50)
      result.set(project.id, {
        withdrawalsCount,
        withdrawalsUsd: withdrawalsCount * (Math.random() * 9000 + 1000),
        depositsCount,
        depositsUsd: depositsCount * (Math.random() * 9000 + 1000),
        indexedUntil: UnixTime.toStartOf(UnixTime.now(), 'hour'),
      })
    }
    return result
  }

  const db = getDb()
  const buckets = getPrivacyFlowBuckets(indexed)
  const records = await db.syncMetadata.getByFeatureAndIds(
    'privacy',
    buckets.map((bucket) => bucket.id),
  )

  await Promise.all(
    indexed.map(async (project) => {
      const sync = getPrivacyFlowSync(getPrivacyFlowBuckets([project]), records)
      if (sync === undefined) return
      const indexedUntil = sync.slowest
      if (indexedUntil <= advisoryTimestamp) {
        result.set(project.id, {
          depositsUsd: 0,
          depositsCount: 0,
          withdrawalsUsd: 0,
          withdrawalsCount: 0,
          indexedUntil,
        })
        return
      }
      const rows = await db.privacyFlowEvent.getBucketedByProjectIds(
        [ProjectId(project.id)],
        UnixTime(advisoryTimestamp),
        UnixTime(indexedUntil),
        'day',
      )
      result.set(project.id, {
        depositsUsd: sum(rows.map((r) => r.depositValueUsd)),
        depositsCount: sum(rows.map((r) => r.depositCount)),
        withdrawalsUsd: sum(rows.map((r) => r.withdrawalValueUsd)),
        withdrawalsCount: sum(rows.map((r) => r.withdrawalCount)),
        indexedUntil,
      })
    }),
  )
  return result
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0)
}
