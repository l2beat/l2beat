import type { PrivacyFlowEventRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { ps } from '~/server/projects'
import { getLiveProtocolIds } from './addLiveFlows'
import { readLive } from './getLiveBn254Tracker'
import { getListedFlows, type RecentBn254Flow } from './getRecentFlows'

const PAGE_SIZE = 50

export type Bn254FlowsPageParams = v.infer<typeof Bn254FlowsPageParams>
export const Bn254FlowsPageParams = v.object({
  /** Not `direction`, which tRPC sends with every infinite query. */
  type: v.enum(['deposit', 'withdrawal']).optional(),
  cursor: v
    .object({
      timestamp: v.number(),
      txHash: v.string(),
      logIndex: v.number(),
      configurationId: v.string(),
    })
    .optional(),
})

export interface Bn254FlowsPage {
  flows: Bn254Flow[]
  nextCursor: Bn254FlowsPageParams['cursor']
  /** Where some flows are neither indexed nor in the live data yet. */
  gap: { from: number; to: number } | undefined
}

export interface Bn254Flow extends RecentBn254Flow {
  txUrl: string | undefined
}

/**
 * Every deposit and withdrawal we have of the page's protocols, newest first.
 * The first page starts with those of the live data that the hourly data has
 * not reached, however many, so the next ones only read indexed rows.
 */
export async function getBn254FlowsPage({
  type,
  cursor,
}: Bn254FlowsPageParams): Promise<Bn254FlowsPage> {
  const none = { flows: [], nextCursor: undefined, gap: undefined }
  if (env.MOCK) return none

  const { hourly, live, snapshot, tokenByBucketId } = await readLive()
  const { flowsUntil } = hourly
  if (flowsUntil === undefined) return none

  const [rows, explorerUrls] = await Promise.all([
    getDb().privacyFlowEvent.getPage({
      projectIds: hourly.protocols
        .filter((p) => typeof p.flows !== 'string')
        .map((p) => p.id),
      direction: type,
      toExclusive: UnixTime(flowsUntil),
      cursor,
      limit: PAGE_SIZE,
    }),
    getExplorerUrls(),
  ])
  const toTxUrl = (chain: string, txHash: string) => {
    const explorerUrl = explorerUrls.get(chain)
    return explorerUrl && `${explorerUrl}/tx/${txHash}`
  }
  const indexed = rows.flatMap((row): Bn254Flow | [] => {
    const token = tokenByBucketId[row.bucketId]
    if (!token) return []
    return {
      protocolId: row.projectId,
      direction: row.direction,
      timestamp: row.timestamp,
      txHash: row.txHash,
      logIndex: row.logIndex,
      symbol: token.symbol,
      amount: Number(row.amount) / 10 ** token.decimals,
      valueUsd: row.valueUsd,
      txUrl: toTxUrl(row.chain, row.txHash),
    }
  })
  const nextCursor =
    rows.length === PAGE_SIZE ? toCursor(rows.at(-1)) : undefined
  if (cursor || !live || !snapshot) {
    return { flows: indexed, nextCursor, gap: undefined }
  }

  const liveIds = getLiveProtocolIds(live)
  const newer = (getListedFlows(snapshot, liveIds, tokenByBucketId) ?? [])
    .filter(
      (flow) =>
        flow.timestamp >= flowsUntil && (!type || flow.direction === type),
    )
    .map((flow) => ({ ...flow, txUrl: toTxUrl('ethereum', flow.txHash) }))
  return {
    flows: [...newer, ...indexed],
    nextCursor,
    gap:
      live.recentFlowsFrom > flowsUntil
        ? { from: flowsUntil, to: live.recentFlowsFrom }
        : undefined,
  }
}

function toCursor(row: PrivacyFlowEventRecord | undefined) {
  if (!row) return undefined
  const { timestamp, txHash, logIndex, configurationId } = row
  return { timestamp, txHash, logIndex, configurationId }
}

async function getExplorerUrls() {
  const projects = await ps.getProjects({ select: ['chainConfig'] })
  return new Map(
    projects.map(({ chainConfig }) => [
      chainConfig.name,
      chainConfig.explorerUrl,
    ]),
  )
}
