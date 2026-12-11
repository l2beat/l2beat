import type { ProjectPrivacyApprovedList } from '@l2beat/config'
import { createPrivacyApprovedListConfigurationId } from '@l2beat/shared'
import { ChainSpecificAddress, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { ps } from '~/server/projects'
import { FrontendInMemoryCache } from '~/utils/FrontendInMemoryCache'
import { ChartRange, rangeToResolution } from '~/utils/range/range'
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
  /** Over every update, whatever the range. Undefined until a list is verified. */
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
  syncedUntil: number | undefined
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
        () => getSnapshot(project.id, approvedList),
      )

  return toResponse(snapshot, params)
}

async function getSnapshot(
  projectId: ProjectId,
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

  const [updates, deposits, configurations, chains] = await Promise.all([
    db.privacyApprovedListUpdate.getSummariesByProjectId(projectId),
    db.privacyFlowEvent.getDepositCountsByTimestamp(projectId),
    db.indexerConfiguration.getByConfigurationIds([configurationId]),
    ps.getProjects({ select: ['chainConfig'] }),
  ])

  return {
    updates,
    deposits,
    explorerUrl: chains.find((c) => c.chainConfig.name === chain)?.chainConfig
      .explorerUrl,
    syncedUntil: configurations[0]?.currentHeight ?? undefined,
  }
}

function toResponse(
  snapshot: Snapshot,
  { range }: PrivacyApprovedListParams,
): PrivacyApprovedListResponse {
  const { updates, deposits, explorerUrl, syncedUntil } = snapshot
  const removals = getApprovedListRemovals(updates)
  // The list is unknown past the time it was read to, and a line carried on
  // from there would show a list that stopped growing.
  const to = Math.min(range[1], syncedUntil ?? range[1])

  return {
    chart: getApprovedListChart(
      updates,
      deposits,
      { from: range[0], to },
      rangeToResolution(range),
    ),
    stats: getApprovedListStats(updates, deposits, removals),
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
  }
}

/** A list that grows by ten entries per deposit and loses a few on two days. */
function getMockSnapshot(): Snapshot {
  const now = UnixTime.toStartOf(UnixTime.now(), 'hour')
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
  }
}
