import type {
  AggregatedInteropTokenRecord,
  AggregatedInteropTransferRecord,
} from '@l2beat/database'
import {
  type InteropBridgeType,
  interopLaneKey,
  type UnixTime,
} from '@l2beat/shared-pure'
import { getDb } from '~/server/database'
import type {
  AggregatedInteropTransferWithTokens,
  InteropSelectionInput,
} from '../types'
import { getAggregatedInteropSnapshotTimestamp } from './getAggregatedInteropTimestamp'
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
  const db = getDb()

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

  const [transfers, tokens] = await Promise.all([
    db.aggregatedInteropTransfer.getByChainsAndTimestamp(
      resolvedSnapshotTimestamp,
      selection.from,
      selection.to,
      types,
      protocolIds,
    ),
    db.aggregatedInteropToken.getByChainsAndTimestamp(
      resolvedSnapshotTimestamp,
      selection.from,
      selection.to,
      types,
      protocolIds,
    ),
  ])

  const anchoredTransfers = transfers.filter((transfer) =>
    transferTouchesChain(transfer, anchorChain),
  )

  const records = joinTokensToTransfers(anchoredTransfers, tokens)

  return { records, snapshotTimestamp: resolvedSnapshotTimestamp }
}

/** Groups tokens first, as scanning them all for each transfer blocks the event loop. */
export function joinTokensToTransfers(
  transfers: AggregatedInteropTransferRecord[],
  tokens: AggregatedInteropTokenRecord[],
): AggregatedInteropTransferWithTokens[] {
  const tokensByLane = Map.groupBy(tokens, interopLaneKey)
  return transfers.map((transfer) => ({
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
