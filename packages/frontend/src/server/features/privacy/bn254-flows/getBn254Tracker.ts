import type { PartySentiment } from '@l2beat/config'
import { getPartyValue } from '@l2beat/config/build/common/parties'
import { assert, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { BN254_ADVISORY } from '~/pages/privacy/bn254-flows/bn254Advisory'
import { getDb } from '~/server/database'
import { getMockNow } from '~/server/features/utils/getMockNow'
import { seededNoise } from '~/server/features/utils/seededNoise'
import { ps } from '~/server/projects'
import { getLogger } from '~/server/utils/logger'
import { manifest } from '~/utils/Manifest'
import { TOKEN_PLACEHOLDER_ICON_URL } from '~/utils/tokenPlaceholderIconUrl'
import { pinTvsRange } from '../../layer2s/tvs/utils/pinTvsRange'
import { getPrivacyProjects, getZkCatalogInfos } from '../getPrivacyProjects'
import type { PrivacyProject } from '../types'
import { getBucketValues } from '../utils/getPrivacyBucketTvls'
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
  /**
   * Each pool of a protocol that has more than one, from the hourly figures
   * even when the protocol's are live: the live sums are not kept per pool.
   */
  pools?: Bn254Pool[]
}

/** One pool of a protocol, such as Tornado Cash's 100 ETH one. */
export interface Bn254Pool {
  id: string
  /** The token and amount, such as "ETH 100". */
  label: string
  /** The token's symbol, such as "ETH". */
  token: string
  /** The amount each deposit and withdrawal moves, such as "100". */
  amount: string
  icon: string
  /** At the protocol's value timestamp. */
  valueSecured: number | undefined
  flows: Bn254Flows
}

function getKeyholderControl(
  project: PrivacyProject,
): Bn254Protocol['keyholders'] {
  if (project.statuses.reviewStatus) {
    return {
      value: getPartyValue('UnderReview', []),
      sentiment: 'UnderReview',
      description: 'This project is under review.',
    }
  }
  const safety = project.parties.slices
    .find((s) => s.id === 'keyholders')
    ?.cells.find((c) => c.property === 'safety')
  assert(safety, 'Missing Keyholders safety assessment')
  return {
    value: getPartyValue(safety.sentiment, [safety]),
    sentiment: safety.sentiment,
    description: safety.text,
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
  const poolValues = await getPoolValues(projects, tvs?.timestamp)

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
        pools: flows.byProject.has(project.id)
          ? getPools(project.privacyInfo.tokens, flows.byBucket, poolValues)
          : undefined,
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
 * TeeRegistry (OxidePortal.withdraw). Every Tacit Starfish block also needs a
 * Ziren proof, which uses only hashes (TacitBlocksV2.land).
 */
const WITHDRAWALS_NEED_MORE_THAN_A_PROOF = [
  ProjectId('zkmoneyv6'),
  ProjectId('tacit-starfish'),
]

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
    p.zkCatalogInfo ? [] : (p.privacyInfo.zkCatalogIds ?? []),
  )
  const catalog =
    catalogIds.length === 0
      ? []
      : await ps.getProjects({ ids: catalogIds, select: ['zkCatalogInfo'] })

  return projects.filter((project) =>
    getZkCatalogInfos(project, catalog).some((info) =>
      usesBn254(info.techStack),
    ),
  )
}

/**
 * What each project holds, at one timestamp for all. A project without a value
 * in the last week is left out, so it cannot hold the others back for good.
 */
async function getCurrentValues(projectIds: string[]) {
  const now = UnixTime.now()
  if (env.MOCK) {
    return {
      timestamp: getMockNow(),
      values: new Map(
        projectIds.map((id) => [
          id,
          seededNoise('bn254-value', id) * 100_000_000,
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
 * The fixed-amount pools of a protocol with more than one, like Tornado
 * Cash's. Tokens come by the value their pools hold, largest first, and each
 * token's pools by amount, smallest first. A bucket of another type is a token
 * in a shared contract, not a pool of its own.
 */
export function getPools(
  tokens: {
    token: { symbol: string; iconUrl?: string }
    buckets: {
      id: string
      type: 'pool' | 'denomination'
      label: string
      denomination?: string
    }[]
  }[],
  flowsByBucket: Map<string, Bn254Flows>,
  values: Map<string, number>,
): Bn254Pool[] | undefined {
  const byToken = tokens
    .map(({ token, buckets }) =>
      buckets
        .filter((bucket) => bucket.type === 'denomination')
        .sort((a, b) => Number(a.denomination) - Number(b.denomination))
        .map(
          (bucket): Bn254Pool => ({
            id: bucket.id,
            label: bucket.label,
            token: token.symbol,
            amount: bucket.denomination ?? bucket.label,
            icon: token.iconUrl ?? TOKEN_PLACEHOLDER_ICON_URL,
            valueSecured: values.get(bucket.id),
            flows: flowsByBucket.get(bucket.id) ?? NO_FLOWS,
          }),
        ),
    )
    .sort((a, b) => sumValues(b) - sumValues(a))
  const pools = byToken.flat()
  return pools.length > 1 ? pools : undefined
}

function sumValues(pools: Bn254Pool[]) {
  return pools.reduce((sum, pool) => sum + (pool.valueSecured ?? 0), 0)
}

/**
 * What each pool holds at the timestamp of the protocols' values, so a
 * protocol's pools add up to its value. Empty without that timestamp.
 */
async function getPoolValues(
  projects: PrivacyProject[],
  timestamp: UnixTime | undefined,
): Promise<Map<string, number>> {
  const withPools = projects.filter(
    (p) =>
      p.privacyInfo.tokens
        .flatMap((t) => t.buckets)
        .filter((b) => b.type === 'denomination').length > 1,
  )
  if (timestamp === undefined || withPools.length === 0) return new Map()
  if (env.MOCK) {
    return new Map(
      getPrivacyFlowBuckets(withPools).map((b) => [
        b.id,
        seededNoise('bn254-pool-value', b.id) * 10_000_000,
      ]),
    )
  }

  const db = getDb()
  const values = await Promise.all(
    withPools.map(async (project) =>
      getBucketValues(
        project.privacyInfo.tokens,
        project.tvsConfig ?? [],
        await db.tvsEscrowValue
          .getByProjectAt(project.id, [timestamp])
          .catch((error) => {
            // Pool values are optional: the page shows no data for them.
            getLogger()
              .for('getBn254Tracker')
              .warn('Escrow values unavailable', {
                projectId: project.id,
                error,
              })
            return []
          }),
      ),
    ),
  )
  return new Map(values.flatMap((v) => [...v]))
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
  byBucket: Map<string, Bn254Flows>
}> {
  const indexed = projects.filter(hasIndexedFlows)

  if (env.MOCK) {
    const byBucket = new Map(
      getPrivacyFlowBuckets(indexed).map((b) => [b.id, getMockFlows(b.id)]),
    )
    return {
      until: getMockNow(),
      byProject: new Map(
        indexed.map((p) => [
          p.id,
          getPrivacyFlowBuckets([p])
            .map((b) => byBucket.get(b.id) ?? NO_FLOWS)
            .reduce(addFlows, NO_FLOWS),
        ]),
      ),
      byBucket,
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
  if (counted.length === 0) {
    return { until: undefined, byProject: new Map(), byBucket: new Map() }
  }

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
  const byBucket = new Map<string, Bn254Flows>()
  for (const row of rows) {
    const flows: Bn254Flows = {
      depositsUsd: row.depositValueUsd,
      depositsCount: row.depositCount,
      withdrawalsUsd: row.withdrawalValueUsd,
      withdrawalsCount: row.withdrawalCount,
    }
    byProject.set(row.projectId, addFlows(byProject.get(row.projectId), flows))
    byBucket.set(row.bucketId, addFlows(byBucket.get(row.bucketId), flows))
  }
  return { until, byProject, byBucket }
}

function getMockFlows(bucketId: string): Bn254Flows {
  const withdrawalsCount = Math.round(
    seededNoise('bn254-flows', bucketId, 'withdrawals') * 500,
  )
  const depositsCount = Math.round(
    seededNoise('bn254-flows', bucketId, 'deposits') * 50,
  )
  return {
    withdrawalsCount,
    withdrawalsUsd:
      withdrawalsCount *
      (seededNoise('bn254-flows', bucketId, 'withdrawal-usd') * 9000 + 1000),
    depositsCount,
    depositsUsd:
      depositsCount *
      (seededNoise('bn254-flows', bucketId, 'deposit-usd') * 9000 + 1000),
  }
}
