import type {
  ProjectPrivacyApprovedList,
  ProjectPrivacyInfo,
} from '@l2beat/config'
import { createPrivacyApprovedListConfigurationId } from '@l2beat/shared'
import { ChainSpecificAddress, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { getMockNow } from '~/server/features/utils/getMockNow'
import { ps } from '~/server/projects'
import { FrontendInMemoryCache } from '~/utils/FrontendInMemoryCache'
import { ChartRange, rangeToResolution } from '~/utils/range/range'
import {
  getPrivacyFlowBuckets,
  getPrivacyFlowSync,
} from '../utils/getPrivacyFlowSync'
import {
  type ApprovedListDeposits,
  type ApprovedListUpdate,
  getApprovedListChart,
  getApprovedListRemovals,
  getApprovedListStats,
  type PrivacyApprovedListChartPoint,
  type PrivacyApprovedListRemoval,
  type PrivacyApprovedListStats,
} from './calculateApprovedList'

export const PrivacyApprovedListParams = v.object({
  projectId: v.string(),
  range: ChartRange,
})

export type PrivacyApprovedListParams = v.infer<
  typeof PrivacyApprovedListParams
>

export interface PrivacyApprovedListResponse {
  chart: PrivacyApprovedListChartPoint[]
  /** Over every update, whatever the range. Undefined until a list is posted. */
  stats: PrivacyApprovedListStats | undefined
  /** Every update that removed entries, newest first. */
  removals: (PrivacyApprovedListRemoval & { txUrl: string | undefined })[]
  /** The time up to which the lists are read. */
  syncedUntil: number | undefined
}

interface Snapshot {
  updates: ApprovedListUpdate[]
  deposits: ApprovedListDeposits[]
  explorerUrl: string | undefined
  /** The time up to which the lists are read. */
  syncedUntil: number | undefined
  /** The time up to which both the lists and the deposits are read. */
  comparedUntil: number | undefined
}

const cache = new FrontendInMemoryCache('getPrivacyApprovedList')

export async function getPrivacyApprovedList(
  params: PrivacyApprovedListParams,
): Promise<PrivacyApprovedListResponse> {
  const project = await ps.getProject({
    id: ProjectId(params.projectId),
    select: ['privacyInfo'],
  })
  const approvedList = project?.privacyInfo.approvedList
  if (!project || !approvedList) return toResponse(emptySnapshot(), params)

  const snapshot = env.MOCK
    ? getMockSnapshot()
    : await cache.get(
        {
          key: ['privacy-approved-list', project.id],
          ttl: 10 * UnixTime.MINUTE,
          staleWhileRevalidate: 15 * UnixTime.MINUTE,
        },
        () => getSnapshot(project.id, project.privacyInfo, approvedList),
      )

  return toResponse(snapshot, params)
}

async function getSnapshot(
  projectId: ProjectId,
  privacyInfo: ProjectPrivacyInfo,
  approvedList: ProjectPrivacyApprovedList,
): Promise<Snapshot> {
  const db = getDb()
  const chain = ChainSpecificAddress.longChain(approvedList.registry)
  const configurationId = createPrivacyApprovedListConfigurationId({
    projectId,
    chain,
    address: ChainSpecificAddress.address(approvedList.registry),
    extractor: approvedList.extractor,
  })

  const buckets = getPrivacyFlowBuckets([{ privacyInfo }])
  // How far the indexers got is read first: rows saved in between are then
  // newer than the times shown, never older.
  const [configurations, flowRecords, chains] = await Promise.all([
    db.indexerConfiguration.getByConfigurationIds([configurationId]),
    db.syncMetadata.getByFeatureAndIds(
      'privacy',
      buckets.map((bucket) => bucket.id),
    ),
    ps.getProjects({ select: ['chainConfig'] }),
  ])
  const [updates, deposits] = await Promise.all([
    db.privacyApprovedListUpdate.getSummariesByProjectId(projectId),
    db.privacyFlowEvent.getDepositCountsByTimestamp(projectId),
  ])

  // The lists and the deposits have an indexer each, and one can fall behind.
  const syncedUntil = configurations[0]?.currentHeight ?? undefined
  const depositsUntil = getPrivacyFlowSync(buckets, flowRecords)?.slowest
  const comparedUntil =
    syncedUntil !== undefined && depositsUntil !== undefined
      ? Math.min(syncedUntil, depositsUntil)
      : undefined

  return {
    updates,
    deposits: deposits.filter(
      (deposit) =>
        comparedUntil !== undefined && deposit.timestamp <= comparedUntil,
    ),
    explorerUrl: chains.find((c) => c.chainConfig.name === chain)?.chainConfig
      .explorerUrl,
    syncedUntil,
    comparedUntil,
  }
}

function toResponse(
  snapshot: Snapshot,
  { range }: PrivacyApprovedListParams,
): PrivacyApprovedListResponse {
  const { updates, deposits, explorerUrl, syncedUntil, comparedUntil } =
    snapshot
  const removals = getApprovedListRemovals(updates)

  return {
    // The chart compares the list with the deposits, so it ends where one of
    // them does: a line carried on from there would show it standing still.
    chart:
      comparedUntil === undefined
        ? []
        : getApprovedListChart(
            updates.filter((update) => update.timestamp <= comparedUntil),
            deposits,
            { from: range[0], to: Math.min(range[1], comparedUntil) },
            rangeToResolution(range),
          ),
    stats: getApprovedListStats(updates, deposits, comparedUntil, removals),
    removals: removals
      .map((removal) => ({
        ...removal,
        txUrl: explorerUrl && `${explorerUrl}/tx/${removal.txHash}`,
      }))
      .reverse(),
    syncedUntil,
  }
}

function emptySnapshot(): Snapshot {
  return {
    updates: [],
    deposits: [],
    explorerUrl: undefined,
    syncedUntil: undefined,
    comparedUntil: undefined,
  }
}

/** A list that grows by ten entries per deposit and loses a few on two days. */
function getMockSnapshot(): Snapshot {
  const now = getMockNow()
  const start = now - 120 * UnixTime.DAY
  const leaf = (n: number) => `0x${n.toString(16).padStart(64, '0')}`
  const tx = (n: number) => `0x${n.toString(16).padStart(64, 'a')}`

  const updates: ApprovedListUpdate[] = []
  const deposits: ApprovedListDeposits[] = []
  let entries = 0
  for (let timestamp = start; timestamp < now; timestamp += 4 * UnixTime.HOUR) {
    const i = updates.length
    deposits.push({ timestamp: timestamp - UnixTime.HOUR, count: 1 + (i % 2) })
    const removed = i === 300 ? [leaf(1), leaf(2), leaf(3)] : []
    const returned = i === 306 ? [leaf(1), leaf(2)] : []
    entries += 10 - removed.length + returned.length
    updates.push({
      timestamp: UnixTime(timestamp),
      txHash: tx(i),
      status: 'verified',
      entries,
      removed,
      returned,
    })
  }

  return {
    updates,
    deposits,
    explorerUrl: 'https://etherscan.io',
    syncedUntil: now,
    comparedUntil: now,
  }
}
