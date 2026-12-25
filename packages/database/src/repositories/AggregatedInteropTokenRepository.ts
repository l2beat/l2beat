import { type InteropBridgeType, UnixTime } from '@l2beat/shared-pure'
import type { Insertable, Selectable } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { AggregatedInteropToken } from '../kysely/generated/types'
import { deleteAllButEarliestPromotedPerDayBefore } from '../utils/deleteAllButEarliestPromotedPerDayBefore'
import type { InteropTransferTypeStatsMap } from './InteropTransferTypeStats'

export interface AggregatedInteropTokenRecord {
  timestamp: UnixTime
  id: string
  bridgeType: InteropBridgeType
  srcChain: string
  dstChain: string
  abstractTokenId: string
  transferTypeStats: InteropTransferTypeStatsMap | undefined
  transferCount: number
  transfersWithDurationCount: number
  totalDurationSum: number
  volume: number
  minTransferValueUsd: number | undefined
  maxTransferValueUsd: number | undefined
  mintedValueUsd: number | undefined
  burnedValueUsd: number | undefined
}

export function toRecord(
  row: Selectable<AggregatedInteropToken>,
): AggregatedInteropTokenRecord {
  return {
    timestamp: UnixTime.fromDate(row.timestamp),
    id: row.id,
    bridgeType: row.bridgeType as InteropBridgeType,
    srcChain: row.srcChain ?? undefined,
    dstChain: row.dstChain ?? undefined,
    abstractTokenId: row.abstractTokenId,
    transferTypeStats:
      (row.transferTypeStats as InteropTransferTypeStatsMap | null) ??
      undefined,
    transferCount: row.transferCount,
    transfersWithDurationCount: row.transfersWithDurationCount,
    totalDurationSum: row.totalDurationSum,
    volume: row.volume,
    minTransferValueUsd: row.minTransferValueUsd ?? undefined,
    maxTransferValueUsd: row.maxTransferValueUsd ?? undefined,
    mintedValueUsd: row.mintedValueUsd ?? undefined,
    burnedValueUsd: row.burnedValueUsd ?? undefined,
  }
}

export function toRow(
  record: AggregatedInteropTokenRecord,
): Insertable<AggregatedInteropToken> {
  return {
    timestamp: UnixTime.toDate(record.timestamp),
    id: record.id,
    bridgeType: record.bridgeType,
    srcChain: record.srcChain,
    dstChain: record.dstChain,
    abstractTokenId: record.abstractTokenId,
    transferTypeStats: record.transferTypeStats,
    transferCount: record.transferCount,
    transfersWithDurationCount: record.transfersWithDurationCount,
    totalDurationSum: record.totalDurationSum,
    volume: record.volume,
    minTransferValueUsd: record.minTransferValueUsd,
    maxTransferValueUsd: record.maxTransferValueUsd,
    mintedValueUsd: record.mintedValueUsd,
    burnedValueUsd: record.burnedValueUsd,
  }
}

export class AggregatedInteropTokenRepository extends BaseRepository {
  async insertMany(records: AggregatedInteropTokenRecord[]): Promise<number> {
    if (records.length === 0) return 0

    const rows = records.map(toRow)
    await this.batch(rows, 1_000, async (batch) => {
      await this.db.insertInto('AggregatedInteropToken').values(batch).execute()
    })
    return rows.length
  }

  async getAll(): Promise<AggregatedInteropTokenRecord[]> {
    const rows = await this.db
      .selectFrom('AggregatedInteropToken')
      .selectAll()
      .execute()

    return rows.map(toRecord)
  }

  async getByChainsAndTimestamp(
    timestamp: UnixTime,
    sourceChains: string[],
    destinationChains: string[],
    types?: InteropBridgeType[],
    protocolIds?: string[],
    options?: {
      includeSameChainTransfers?: boolean
    },
  ): Promise<AggregatedInteropTokenRecord[]> {
    if (
      sourceChains.length === 0 ||
      destinationChains.length === 0 ||
      protocolIds?.length === 0 ||
      types?.length === 0
    ) {
      return []
    }

    let query = this.db
      .selectFrom('AggregatedInteropToken')
      .selectAll()
      .where('timestamp', '=', UnixTime.toDate(timestamp))
      .where('srcChain', 'in', sourceChains)
      .where('dstChain', 'in', destinationChains)

    if (protocolIds) {
      query = query.where('id', 'in', protocolIds)
    }

    if (!options?.includeSameChainTransfers) {
      query = query.whereRef('srcChain', '!=', 'dstChain')
    }

    if (types) {
      query = query.where('bridgeType', 'in', types)
    }

    const rows = await query.execute()
    return rows.map(toRecord)
  }

  async getByChainsIdAndTimestamp(
    timestamp: UnixTime,
    id: string,
    sourceChains: string[],
    destinationChains: string[],
    type?: InteropBridgeType,
    options?: {
      includeSameChainTransfers?: boolean
    },
  ): Promise<AggregatedInteropTokenRecord[]> {
    if (sourceChains.length === 0 || destinationChains.length === 0) {
      return []
    }

    let query = this.db
      .selectFrom('AggregatedInteropToken')
      .selectAll()
      .where('timestamp', '=', UnixTime.toDate(timestamp))
      .where('srcChain', 'in', sourceChains)
      .where('dstChain', 'in', destinationChains)
      .where('id', '=', id)

    if (!options?.includeSameChainTransfers) {
      query = query.whereRef('srcChain', '!=', 'dstChain')
    }

    if (type) {
      query = query.where('bridgeType', '=', type)
    }

    const rows = await query.execute()
    return rows.map(toRecord)
  }

  /**
   * Ordered by lane so that the winner of a tie, such as the top protocol of a
   * token without a price, does not depend on how the rows are stored.
   */
  async getByTokenChainsAndTimestamp(
    abstractTokenId: string,
    timestamp: UnixTime,
    sourceChains: string[],
    destinationChains: string[],
  ): Promise<AggregatedInteropTokenRecord[]> {
    if (sourceChains.length === 0 || destinationChains.length === 0) {
      return []
    }

    const rows = await this.db
      .selectFrom('AggregatedInteropToken')
      .selectAll()
      .where('abstractTokenId', '=', abstractTokenId)
      .where('timestamp', '=', UnixTime.toDate(timestamp))
      .where('srcChain', 'in', sourceChains)
      .where('dstChain', 'in', destinationChains)
      .whereRef('srcChain', '!=', 'dstChain')
      .orderBy(['srcChain', 'dstChain', 'id', 'bridgeType'])
      .execute()
    return rows.map(toRecord)
  }

  /**
   * Filters rows like `getByTokenChainsAndTimestamp`, so that method returns
   * the token's rows for the snapshot found here.
   */
  async getLatestPromotedTimestampForToken(
    abstractTokenId: string,
    options: {
      upTo: UnixTime
      sourceChains: string[]
      destinationChains: string[]
    },
  ): Promise<UnixTime | undefined> {
    if (
      options.sourceChains.length === 0 ||
      options.destinationChains.length === 0
    ) {
      return undefined
    }

    const result = await this.db
      .selectFrom('AggregatedInteropToken as token')
      .innerJoin(
        'InteropAggregateStatus as status',
        'status.timestamp',
        'token.timestamp',
      )
      .select('token.timestamp')
      .where('status.status', '=', 'promoted')
      .where('token.abstractTokenId', '=', abstractTokenId)
      .where('token.timestamp', '<=', UnixTime.toDate(options.upTo))
      .where('token.srcChain', 'in', options.sourceChains)
      .where('token.dstChain', 'in', options.destinationChains)
      .whereRef('token.srcChain', '!=', 'token.dstChain')
      .where('token.transferCount', '>', 0)
      .orderBy('token.timestamp', 'desc')
      .limit(1)
      .executeTakeFirst()

    return result?.timestamp ? UnixTime.fromDate(result.timestamp) : undefined
  }

  deleteAllButEarliestPromotedPerDayBefore(
    timestamp: UnixTime,
  ): Promise<number> {
    return deleteAllButEarliestPromotedPerDayBefore(
      this.db,
      'AggregatedInteropToken',
      timestamp,
    )
  }

  async deleteByTimestamp(timestamp: UnixTime): Promise<number> {
    const result = await this.db
      .deleteFrom('AggregatedInteropToken')
      .where('timestamp', '=', UnixTime.toDate(timestamp))
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db
      .deleteFrom('AggregatedInteropToken')
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async getByTimestamp(
    timestamp: UnixTime,
  ): Promise<AggregatedInteropTokenRecord[]> {
    const rows = await this.db
      .selectFrom('AggregatedInteropToken')
      .selectAll()
      .where('timestamp', '=', UnixTime.toDate(timestamp))
      .execute()

    return rows.map(toRecord)
  }
}
