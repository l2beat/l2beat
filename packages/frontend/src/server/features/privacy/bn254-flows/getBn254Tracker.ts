import type { PartySentiment } from '@l2beat/config'
import { getPartyValue } from '@l2beat/config/build/common/parties'
import { assert, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { BN254_ADVISORY } from '~/pages/privacy/bn254-flows/bn254Advisory'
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
import {
  addFlows,
  type Bn254Flows,
  type Bn254ProtocolFigures,
  type Bn254Totals,
  getBn254Totals,
  getLatestCommonValues,
  NO_FLOWS,
  usesBn254,
} from './bn254Stats'

export interface Bn254Protocol extends Bn254ProtocolFigures {
  id: string
  name: string
  icon: string
  href: string
  keyholders: { value: string; sentiment: PartySentiment; description: string }
}

function getKeyholderControl(
  project: PrivacyProject,
): Bn254Protocol['keyholders'] {
  const take = project.parties.slices
    .find((s) => s.id === 'keyholders')
    ?.cells.find((c) => c.verb === 'take')
  assert(take, 'Missing Keyholders take assessment')
  return {
    value: take.verdict ?? getPartyValue('keyholders', take.sentiment, 'take'),
    sentiment: take.sentiment,
    description: take.text,
  }
}

export interface Bn254Tracker {
  /** Sorted by value secured, largest first. */
  protocols: Bn254Protocol[]
  totals: Bn254Totals
  /** The data point every current value is from. */
  tvsTimestamp: number | undefined
  /** Where every counted flow ends, exclusive. Undefined when none count yet. */
  flowsUntil: number | undefined
}

/**
 * The active privacy protocols that verify BN254 proofs and hold value we
 * track, with what they hold now and what moved in and out since the advisory.
 */
export async function getBn254Tracker(): Promise<Bn254Tracker> {
  const projects = await getBn254PrivacyProjects()
  const [tvs, flows] = await Promise.all([
    getCurrentValues(projects.map((p) => p.id)),
    getFlowsSinceAdvisory(projects),
  ])

  const protocols = projects
    .map(
      (project): Bn254Protocol => ({
        id: project.id,
        name: project.name,
        icon: manifest.getUrl(`/icons/${project.slug}.png`),
        href: `/privacy/projects/${project.slug}`,
        keyholders: getKeyholderControl(project),
        valueSecured: tvs?.values.get(project.id),
        flows: hasIndexedFlows(project)
          ? (flows.byProject.get(project.id) ?? 'awaiting')
          : 'notIndexed',
      }),
    )
    .sort((a, b) => (b.valueSecured ?? 0) - (a.valueSecured ?? 0))

  return {
    protocols,
    totals: getBn254Totals(protocols),
    tvsTimestamp: tvs?.timestamp,
    flowsUntil: flows.until,
  }
}

/**
 * Projects where a BN254 proof is not enough to withdraw funds. zk.money's
 * portals also require a signature from an enclave registered in its
 * TeeRegistry (OxidePortal.withdraw).
 */
const WITHDRAWALS_NEED_MORE_THAN_A_PROOF = [ProjectId('zkmoneyv6')]

/**
 * Active privacy projects with TVS whose own proof system, or the ZK catalog
 * entry they point to, is tagged with the BN254 curve, unless a proof alone
 * cannot withdraw their funds.
 */
async function getBn254PrivacyProjects(): Promise<PrivacyProject[]> {
  const projects = (await getPrivacyProjects()).filter(
    (project) =>
      project.tvsConfig !== undefined &&
      !WITHDRAWALS_NEED_MORE_THAN_A_PROOF.includes(project.id),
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
 * What each project holds, at one timestamp for all. A project without a value
 * in the last week is left out, so it cannot hold the others back for good.
 */
async function getCurrentValues(projectIds: string[]) {
  const now = UnixTime.now()
  if (env.MOCK) {
    return {
      timestamp: UnixTime.toStartOf(now, 'hour'),
      values: new Map(
        projectIds.map((id) => [id, Math.random() * 100_000_000]),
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

function hasIndexedFlows(project: PrivacyProject) {
  return getPrivacyFlowBuckets([project]).length > 0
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
    return sync && sync.slowest > BN254_ADVISORY.timestamp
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
