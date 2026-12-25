import type {
  AggregatedInteropTokenRecord,
  AggregatedInteropTransferRecord,
} from '@l2beat/database'
import {
  type InteropBridgeType,
  type InteropLane,
  interopLaneKey,
  type UnixTime,
} from '@l2beat/shared-pure'
import { getDb } from '~/server/database'
import { getLogger } from '~/server/utils/logger'
import { isFrontendCacheEnabled } from '~/utils/FrontendInMemoryCache'
import type {
  AggregatedInteropTransferWithTokens,
  InteropSelectionInput,
} from '../types'
import { getAggregatedInteropSnapshotTimestamp } from './getAggregatedInteropTimestamp'
import { InteropSnapshotCache } from './InteropSnapshotCache'
import { transferTouchesChain } from './transferTouchesChain'

interface AggregatedInteropTransferWithTokensResult {
  records: AggregatedInteropTransferWithTokens[]
  snapshotTimestamp: UnixTime | undefined
}

export async function getLatestAggregatedInteropTransferWithTokens({
  selection,
  types,
  protocolIds,
  anchorChain,
  snapshotTimestamp,
}: {
  selection: InteropSelectionInput
  types?: InteropBridgeType[]
  protocolIds?: string[]
  anchorChain?: string
  /** Pass when already resolved to skip the lookup. */
  snapshotTimestamp?: UnixTime
}): Promise<AggregatedInteropTransferWithTokensResult> {
  const { from, to } = selection
  if (
    from.length === 0 ||
    to.length === 0 ||
    protocolIds?.length === 0 ||
    types?.length === 0
  ) {
    return { records: [], snapshotTimestamp: undefined }
  }

  const resolvedSnapshotTimestamp =
    snapshotTimestamp ?? (await getAggregatedInteropSnapshotTimestamp())
  if (!resolvedSnapshotTimestamp) {
    return { records: [], snapshotTimestamp: undefined }
  }

  const snapshot = await getCachedSnapshot(resolvedSnapshotTimestamp)
  const filter = { selection, types, protocolIds }
  const records = snapshot
    ? filterSnapshot(snapshot, filter)
    : await readRecords(resolvedSnapshotTimestamp, filter)

  return {
    records: records.filter((record) =>
      transferTouchesChain(record, anchorChain),
    ),
    snapshotTimestamp: resolvedSnapshotTimestamp,
  }
}

const snapshotCache = new InteropSnapshotCache({
  getVersion: (timestamp) =>
    getDb().interopAggregateStatus.getAggregatesVersion(timestamp),
  read: async (timestamp) => {
    const [transfers, tokens] = await Promise.all([
      getDb().aggregatedInteropTransfer.getByTimestamp(timestamp),
      getDb().aggregatedInteropToken.getByTimestamp(timestamp),
    ])
    return joinTokensToTransfers(transfers, tokens)
  },
  logger: getLogger().for('InteropSnapshotCache'),
})

function getCachedSnapshot(timestamp: UnixTime) {
  return isFrontendCacheEnabled() ? snapshotCache.get(timestamp) : undefined
}

interface SnapshotFilter {
  selection: InteropSelectionInput
  types?: InteropBridgeType[]
  protocolIds?: string[]
}

async function readRecords(
  timestamp: UnixTime,
  { selection: { from, to }, types, protocolIds }: SnapshotFilter,
): Promise<AggregatedInteropTransferWithTokens[]> {
  const db = getDb()
  const [transfers, tokens] = await Promise.all([
    db.aggregatedInteropTransfer.getByChainsAndTimestamp(
      timestamp,
      from,
      to,
      types,
      protocolIds,
    ),
    db.aggregatedInteropToken.getByChainsAndTimestamp(
      timestamp,
      from,
      to,
      types,
      protocolIds,
    ),
  ])
  return joinTokensToTransfers(transfers, tokens)
}

/** Keeps the rows that `getByChainsAndTimestamp` would select. */
export function filterSnapshot(
  snapshot: readonly AggregatedInteropTransferWithTokens[],
  { selection, types, protocolIds }: SnapshotFilter,
): AggregatedInteropTransferWithTokens[] {
  const from = new Set(selection.from)
  const to = new Set(selection.to)
  const ids = protocolIds && new Set(protocolIds)
  return snapshot.filter(
    ({ srcChain, dstChain, bridgeType, id }) =>
      srcChain !== dstChain &&
      from.has(srcChain) &&
      to.has(dstChain) &&
      (!types || types.includes(bridgeType)) &&
      (!ids || ids.has(id)),
  )
}

/**
 * Groups tokens first, as scanning them all for each transfer blocks the event
 * loop. Sorts, so that ties and rounding don't depend on how Postgres stores
 * the rows, nor on whether they came from memory.
 */
export function joinTokensToTransfers(
  transfers: AggregatedInteropTransferRecord[],
  tokens: AggregatedInteropTokenRecord[],
): AggregatedInteropTransferWithTokens[] {
  const tokensByLane = Map.groupBy(
    tokens.toSorted((a, b) => compare(a.abstractTokenId, b.abstractTokenId)),
    interopLaneKey,
  )
  return transfers.toSorted(compareLanes).map((transfer) => ({
    ...transfer,
    tokens: (tokensByLane.get(interopLaneKey(transfer)) ?? []).map((token) => ({
      abstractTokenId: token.abstractTokenId,
      transferCount: token.transferCount,
      totalDurationSum: token.totalDurationSum,
      transfersWithDurationCount: token.transfersWithDurationCount,
      volume: token.volume,
      minTransferValueUsd: token.minTransferValueUsd,
      maxTransferValueUsd: token.maxTransferValueUsd,
      mintedValueUsd: token.mintedValueUsd,
      burnedValueUsd: token.burnedValueUsd,
      transferTypeStats: token.transferTypeStats,
    })),
  }))
}

function compareLanes(a: InteropLane, b: InteropLane): number {
  return (
    compare(a.srcChain, b.srcChain) ||
    compare(a.dstChain, b.dstChain) ||
    compare(a.id, b.id) ||
    compare(a.bridgeType, b.bridgeType)
  )
}

function compare(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0
}
