import type {
  Milestone,
  PrivacyAttribute,
  PrivacyCategory,
  PrivacyExitWindow,
  PrivacyRiskGroup,
  PrivacySummaryValue,
  ProjectAuditCoverage,
  ProjectContracts,
  ProjectDiscoveryUpdate,
  ProjectDisplay,
  ProjectGarden,
  ProjectPermissions,
  ProjectPrivacyAdversaries,
  ProjectPrivacyApprovedList,
  ProjectPrivacyCompliance,
  ProjectPrivacyReferenceApp,
  ProjectStatuses,
  ProjectUpgradesAndGovernance,
  ProjectZkCatalogInfo,
} from '@l2beat/config'
import type {
  PrivacyFlowBucketRecord,
  PrivacyFlowBucketTotalRecord,
  TokenValueRecord,
} from '@l2beat/database'
import type { OssificationHistory } from '@l2beat/shared/frontend'
import type { ProjectId } from '@l2beat/shared-pure'
import { assertUnreachable, UnixTime } from '@l2beat/shared-pure'
import type { ProjectIconListItem } from '~/components/ProjectIconList'
import { env } from '~/env'
import { getDb } from '~/server/database'
import {
  getProjectOssification,
  type ProjectOssificationView,
} from '~/server/features/projects/ossification/getProjectOssification'
import { seededNoise } from '~/server/features/utils/seededNoise'
import { ps } from '~/server/projects'
import { getLogger } from '~/server/utils/logger'
import { calculatePercentageChange } from '~/utils/calculatePercentageChange'
import { PROJECT_PAGE_METADATA_FIELDS } from '~/utils/project/getProjectUrl'
import { TOKEN_PLACEHOLDER_ICON_URL } from '~/utils/tokenPlaceholderIconUrl'
import {
  getPrivacyAnonymitySetType,
  type PrivacyAnonymitySetType,
} from './anonymity-set/getPrivacyAnonymitySetSeries'
import {
  getPrivacyAnonymitySetSummaries,
  type PrivacyAnonymitySetSummary,
} from './anonymity-set/getPrivacyAnonymitySetSummaries'
import { getPrivacyProject } from './getPrivacyProjects'
import type {
  PrivacyAsset,
  PrivacyBucket,
  PrivacyProject,
  PrivacyRelayerStat,
} from './types'
import { getPrivacyBucketTvls } from './utils/getPrivacyBucketTvls'
import { getScalingProjectItems } from './utils/getPrivacyScalingLinks'
import { getPrivacyTrackedChains } from './utils/getPrivacyTrackedChains'

interface PrivacyProjectFlowData {
  totals: PrivacyFlowBucketTotalRecord[]
  daily30d: PrivacyFlowBucketRecord[]
  tokenValues: TokenValueRecord[]
  /** Value of each bucket's pool at its asset's latest TVL, by bucket id. */
  bucketTvls: Map<string, number>
}

export interface PrivacyProjectDetails {
  id: ProjectId
  slug: string
  name: string
  shortName?: string
  archivedAt?: UnixTime
  display: ProjectDisplay
  contracts?: ProjectContracts
  permissions?: Record<string, ProjectPermissions>
  discoveryUpdates?: ProjectDiscoveryUpdate[]
  ossification?: ProjectOssificationView
  auditCoverage?: ProjectAuditCoverage
  statuses: ProjectStatuses
  zkCatalogInfo?: ProjectZkCatalogInfo
  garden?: ProjectGarden
  /** Picks which `garden` verdict applies, see `ProjectGarden`. */
  ossificationHistory?: OssificationHistory
  trustedSetups: ProjectZkCatalogInfo['trustedSetups']
  allProofsRequired: ProjectZkCatalogInfo['allProofsRequired']
  category: PrivacyCategory
  exitWindow: PrivacyExitWindow
  adversaries: ProjectPrivacyAdversaries
  referenceApp?: ProjectPrivacyReferenceApp
  reproducibility: PrivacySummaryValue
  anonymitySetType: PrivacyAnonymitySetType | undefined
  ellipticCurveBreakNote: string | undefined
  /** Set when the project's approved list is followed, see `ProjectPrivacyApprovedList`. */
  approvedListExtractor: ProjectPrivacyApprovedList['extractor'] | undefined
  hasTvl: boolean
  detailedDescription?: string
  riskSummary?: PrivacyRiskGroup[]
  compliance?: ProjectPrivacyCompliance
  upgradesAndGovernance?: ProjectUpgradesAndGovernance
  attributes: PrivacyAttribute[]
  milestones: Milestone[]
  trackedOn: ProjectIconListItem[]
  scalingProjects: ProjectIconListItem[]
  assets: PrivacyAsset[]
  summary: {
    bucketCount: number
    deposits: {
      total: number
      last7d: number
      change7d: number
      last30d: number
    }
    depositedValueUsd: {
      total: number
      last7d: number
      last30d: number
    }
    anonymitySet: PrivacyAnonymitySetSummary
    relayerStat?: PrivacyRelayerStat
  }
}

export async function getPrivacyProjectDetails(
  slug: string,
): Promise<PrivacyProjectDetails | undefined> {
  const project = await getPrivacyProject(slug)
  if (!project) {
    return undefined
  }

  const projectId = project.id

  const now = UnixTime.now()
  const currentDay = UnixTime.toStartOf(now, 'day')
  const last7dCutoff = currentDay - 7 * UnixTime.DAY
  const last30dCutoff = currentDay - 30 * UnixTime.DAY

  const [
    { totals, daily30d, tokenValues, bucketTvls },
    anonymitySets,
    relayerStat,
    trackedOn,
    scalingProjects,
    ossification,
  ] = await Promise.all([
    getPrivacyProjectFlowData(project, last30dCutoff, currentDay, now),
    getPrivacyAnonymitySetSummaries([project], currentDay),
    getRelayerStat(project, UnixTime(now - 30 * UnixTime.DAY), now),
    getTrackedOn(project),
    getScalingProjects(project),
    getProjectOssification(project),
  ])

  const tvlBySymbol = new Map<string, number>()
  for (const tv of tokenValues) {
    const tvlToken = project.tvsConfig?.find(
      (t: { id: string; symbol: string }) => t.id === tv.tokenId,
    )
    if (tvlToken) {
      const existing = tvlBySymbol.get(tvlToken.symbol) ?? 0
      tvlBySymbol.set(tvlToken.symbol, existing + tv.valueForProject)
    }
  }
  const totalIndex = new Map<string, PrivacyFlowBucketTotalRecord>()
  for (const total of totals) {
    totalIndex.set(`${total.projectId}::${total.bucketId}`, total)
  }

  const daily30dIndex = new Map<string, PrivacyFlowBucketRecord>()
  const daily7dIndex = new Map<string, PrivacyFlowBucketRecord>()
  for (const row of daily30d) {
    const key = `${row.projectId}::${row.bucketId}`
    const base = {
      projectId: row.projectId,
      bucketId: row.bucketId,
      timestamp: row.timestamp,
      depositCount: 0,
      withdrawalCount: 0,
      depositAmount: 0n,
      withdrawalAmount: 0n,
      depositValueUsd: 0,
      withdrawalValueUsd: 0,
    }

    const existing30d = daily30dIndex.get(key) ?? { ...base }
    existing30d.depositCount += row.depositCount
    existing30d.withdrawalCount += row.withdrawalCount
    existing30d.depositAmount += row.depositAmount
    existing30d.withdrawalAmount += row.withdrawalAmount
    existing30d.depositValueUsd += row.depositValueUsd
    existing30d.withdrawalValueUsd += row.withdrawalValueUsd
    daily30dIndex.set(key, existing30d)

    if (row.timestamp >= last7dCutoff) {
      const existing7d = daily7dIndex.get(key) ?? { ...base }
      existing7d.depositCount += row.depositCount
      existing7d.withdrawalCount += row.withdrawalCount
      existing7d.depositAmount += row.depositAmount
      existing7d.withdrawalAmount += row.withdrawalAmount
      existing7d.depositValueUsd += row.depositValueUsd
      existing7d.withdrawalValueUsd += row.withdrawalValueUsd
      daily7dIndex.set(key, existing7d)
    }
  }

  const assets = project.privacyInfo.tokens.map((token) => {
    const symbol = token.token.symbol
    const assetTvl = tvlBySymbol.get(symbol) ?? null

    let assetDepositsTotal = 0
    let assetDeposits7d = 0
    let assetDeposits30d = 0
    let assetValueTotal = 0
    let assetValue7d = 0
    let assetValue30d = 0

    const buckets = token.buckets.map((bucket) => {
      const key = `${projectId}::${bucket.id}`
      const total = totalIndex.get(key)
      const daily7d = daily7dIndex.get(key)
      const daily30d = daily30dIndex.get(key)

      const depositCountTotal = total?.depositCount ?? 0
      const depositCount7d = daily7d?.depositCount ?? 0
      const depositCount30d = daily30d?.depositCount ?? 0
      const depositValueTotal = total?.depositValueUsd ?? 0
      const depositValue7d = daily7d?.depositValueUsd ?? 0
      const depositValue30d = daily30d?.depositValueUsd ?? 0

      assetDepositsTotal += depositCountTotal
      assetDeposits7d += depositCount7d
      assetDeposits30d += depositCount30d
      assetValueTotal += depositValueTotal
      assetValue7d += depositValue7d
      assetValue30d += depositValue30d

      return {
        id: bucket.id,
        label: bucket.label,
        type: bucket.type,
        denomination: bucket.denomination,
        totalAmount: null,
        totalValueUsd: bucketTvls.get(bucket.id) ?? null,
        deposits: {
          total: depositCountTotal,
          last7d: depositCount7d,
          last30d: depositCount30d,
        },
        depositedValueUsd: {
          total: depositValueTotal,
          last7d: depositValue7d,
          last30d: depositValue30d,
        },
      } satisfies PrivacyBucket
    })

    return {
      symbol,
      iconUrl: token.token.iconUrl ?? TOKEN_PLACEHOLDER_ICON_URL,
      address: token.token.address,
      decimals: token.token.decimals,
      bucketCount: buckets.length,
      totalAmount: 0,
      totalValueUsd: assetTvl,
      deposits: {
        total: assetDepositsTotal,
        last7d: assetDeposits7d,
        last30d: assetDeposits30d,
      },
      depositedValueUsd: {
        total: assetValueTotal,
        last7d: assetValue7d,
        last30d: assetValue30d,
      },
      buckets: buckets.sort((a, b) =>
        a.label.localeCompare(b.label, undefined, { numeric: true }),
      ),
    } satisfies PrivacyAsset
  })

  const orderedAssets = assets.sort((a, b) => {
    const valueDelta = (b.totalValueUsd ?? 0) - (a.totalValueUsd ?? 0)
    if (valueDelta !== 0) return valueDelta
    return a.symbol.localeCompare(b.symbol, undefined, { numeric: true })
  })

  let summaryBucketCount = 0
  let summaryDepositsTotal = 0
  let summaryDeposits7d = 0
  let summaryDeposits30d = 0
  let summaryValueTotal = 0
  let summaryValue7d = 0
  let summaryValue30d = 0

  for (const asset of orderedAssets) {
    summaryBucketCount += asset.bucketCount
    summaryDepositsTotal += asset.deposits.total
    summaryDeposits7d += asset.deposits.last7d
    summaryDeposits30d += asset.deposits.last30d
    summaryValueTotal += asset.depositedValueUsd.total
    summaryValue7d += asset.depositedValueUsd.last7d
    summaryValue30d += asset.depositedValueUsd.last30d
  }

  return {
    id: project.id,
    slug: project.slug,
    name: project.name,
    shortName: project.shortName,
    archivedAt: project.archivedAt,
    display: project.display,
    contracts: project.contracts,
    permissions: project.permissions,
    discoveryUpdates: project.discoveryUpdates,
    ossification,
    auditCoverage: project.auditCoverage,
    statuses: project.statuses,
    zkCatalogInfo: project.zkCatalogInfo,
    garden: project.garden,
    ossificationHistory: project.ossificationHistory,
    trustedSetups: project.trustedSetups,
    allProofsRequired: project.allProofsRequired,
    category: project.privacyInfo.category,
    exitWindow: project.privacyInfo.exitWindow,
    adversaries: project.privacyInfo.adversaries,
    referenceApp: project.privacyInfo.referenceApp,
    reproducibility: project.privacyInfo.reproducibility,
    anonymitySetType: getPrivacyAnonymitySetType(project),
    ellipticCurveBreakNote:
      project.privacyInfo.anonymitySetEllipticCurveBreak?.note,
    approvedListExtractor: project.privacyInfo.approvedList?.extractor,
    hasTvl: project.tvsConfig !== undefined,
    detailedDescription:
      project.privacyInfo.detailedDescription ??
      project.display.detailedDescription,
    riskSummary: project.privacyInfo.riskSummary,
    compliance: project.privacyInfo.compliance,
    upgradesAndGovernance: project.privacyInfo.upgradesAndGovernance,
    attributes: project.privacyInfo.attributes ?? [],
    milestones: [...(project.milestones ?? [])].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    ),
    trackedOn,
    scalingProjects,
    assets: orderedAssets,
    summary: {
      bucketCount: summaryBucketCount,
      deposits: {
        total: summaryDepositsTotal,
        last7d: summaryDeposits7d,
        change7d: calculatePercentageChange(
          summaryDeposits7d,
          daily30d
            .filter(
              (row) =>
                row.timestamp >= last7dCutoff - 7 * UnixTime.DAY &&
                row.timestamp < last7dCutoff,
            )
            .reduce((sum, row) => sum + row.depositCount, 0),
        ),
        last30d: summaryDeposits30d,
      },
      depositedValueUsd: {
        total: summaryValueTotal,
        last7d: summaryValue7d,
        last30d: summaryValue30d,
      },
      anonymitySet: anonymitySets.get(project.id) ?? { status: 'unavailable' },
      relayerStat,
    },
  }
}

async function getTrackedOn(
  project: PrivacyProject,
): Promise<ProjectIconListItem[]> {
  const chainProjects = await ps.getProjects({
    select: ['chainConfig'],
    optional: [...PROJECT_PAGE_METADATA_FIELDS],
  })
  return getPrivacyTrackedChains(project.privacyInfo.trackedOn, chainProjects)
}

async function getScalingProjects(
  project: PrivacyProject,
): Promise<ProjectIconListItem[]> {
  const ids = project.privacyInfo.scalingProjects
  if (!ids || ids.length === 0) return []
  const scalingProjects = await ps.getProjects({
    ids,
    select: ['scalingInfo'],
    optional: ['scalingStage', ...PROJECT_PAGE_METADATA_FIELDS],
  })
  return getScalingProjectItems(ids, scalingProjects)
}

const MIN_OBSERVED_DAYS_FOR_AVERAGE = 7

async function getRelayerStat(
  project: PrivacyProject,
  from: UnixTime,
  to: UnixTime,
): Promise<PrivacyRelayerStat | undefined> {
  const tracking = project.privacyInfo.relayerTracking
  if (!tracking) {
    return undefined
  }

  if (env.MOCK) {
    switch (tracking.type) {
      case 'onchainEvents':
        return {
          kind: 'activeRelayers',
          value: Math.round(seededNoise('privacy-relayers', project.id) * 20),
        }
      case 'railgunWaku':
        return {
          kind: 'avgDailyRelayers',
          value: Math.round(seededNoise('privacy-relayers', project.id) * 20),
        }
      default:
        assertUnreachable(tracking)
    }
  }

  switch (tracking.type) {
    case 'onchainEvents': {
      const count = await getDb().privacyRelayerActivity.getActiveRelayerCount(
        project.id,
        from,
        to,
      )
      return { kind: 'activeRelayers', value: count }
    }
    case 'railgunWaku': {
      const result = await getDb().privacyRelayerSample.getAverageRelayerCount(
        project.id,
        from,
        to,
      )
      if (
        result === undefined ||
        result.observedDays < MIN_OBSERVED_DAYS_FOR_AVERAGE
      ) {
        return undefined
      }
      return { kind: 'avgDailyRelayers', value: Math.round(result.average) }
    }
    default:
      assertUnreachable(tracking)
  }
}

async function getPrivacyProjectFlowData(
  project: PrivacyProject,
  from: UnixTime,
  to: UnixTime,
  now: UnixTime,
): Promise<PrivacyProjectFlowData> {
  const projectId = project.id

  if (env.MOCK) {
    return getMockPrivacyProjectFlowData(project, from, to)
  }

  const db = getDb()
  const tokenIds = (project.tvsConfig ?? []).map((token) => token.id)
  const [totals, daily30d, tokenValues] = await Promise.all([
    db.privacyFlowEvent.getBucketTotalsByProjectIds([projectId]),
    db.privacyFlowEvent.getBucketedByProjectIds([projectId], from, to, 'day'),
    db.tvsTokenValue.getAtOrBefore(
      tokenIds.map((tokenId) => ({ projectId, tokenId, timestamp: now })),
      { nonZeroOnly: true },
    ),
  ])
  const escrowValues = await db.tvsEscrowValue
    .getByProjectAt(projectId, [
      ...new Set(tokenValues.map((value) => value.timestamp)),
    ])
    .catch((error) => {
      // Bucket values are optional, so the page still renders when they
      // can't be read, e.g. before the backend has created their table.
      getLogger()
        .for('getPrivacyProjectDetails')
        .warn('Escrow values unavailable', { projectId, error })
      return []
    })
  const bucketTvls = getPrivacyBucketTvls(
    project.privacyInfo.tokens,
    project.tvsConfig ?? [],
    tokenValues,
    escrowValues,
  )
  return { totals, daily30d, tokenValues, bucketTvls }
}

function getMockPrivacyProjectFlowData(
  project: PrivacyProject,
  from: UnixTime,
  to: UnixTime,
): PrivacyProjectFlowData {
  const projectId = project.id
  const noise = (...keys: (string | number)[]) =>
    seededNoise('privacy-details', projectId, ...keys)
  const bucketIds = project.privacyInfo.tokens.flatMap((token) =>
    token.buckets.map((bucket) => bucket.id),
  )
  const tokenIds = (project.tvsConfig ?? []).map((token) => token.id)

  const totals = bucketIds.map(
    (bucketId): PrivacyFlowBucketTotalRecord => ({
      projectId,
      bucketId,
      depositCount: Math.round(noise('totals', bucketId, 'deposits') * 5000),
      withdrawalCount: Math.round(
        noise('totals', bucketId, 'withdrawals') * 5000,
      ),
      depositAmount: 0n,
      withdrawalAmount: 0n,
      depositValueUsd: noise('totals', bucketId, 'deposit-usd') * 10_000_000,
      withdrawalValueUsd:
        noise('totals', bucketId, 'withdrawal-usd') * 10_000_000,
    }),
  )

  const daily30d: PrivacyFlowBucketRecord[] = []
  for (let timestamp = from; timestamp <= to; timestamp += UnixTime.DAY) {
    for (const bucketId of bucketIds) {
      daily30d.push({
        projectId,
        bucketId,
        timestamp: UnixTime(timestamp),
        depositCount: Math.round(
          noise('daily', bucketId, timestamp, 'deposits') * 100,
        ),
        withdrawalCount: Math.round(
          noise('daily', bucketId, timestamp, 'withdrawals') * 100,
        ),
        depositAmount: 0n,
        withdrawalAmount: 0n,
        depositValueUsd:
          noise('daily', bucketId, timestamp, 'deposit-usd') * 100_000,
        withdrawalValueUsd:
          noise('daily', bucketId, timestamp, 'withdrawal-usd') * 100_000,
      })
    }
  }

  const tokenValues = tokenIds.map(
    (tokenId): TokenValueRecord => ({
      timestamp: to,
      configurationId: tokenId,
      projectId,
      tokenId,
      amount: 0,
      value: 0,
      valueForProject: noise('token-value', tokenId) * 5_000_000,
      valueForSummary: 0,
      priceUsd: 0,
    }),
  )

  const bucketTvls = new Map(
    bucketIds.map((bucketId) => [
      bucketId,
      noise('bucket-tvl', bucketId) * 1_000_000,
    ]),
  )

  return { totals, daily30d, tokenValues, bucketTvls }
}
