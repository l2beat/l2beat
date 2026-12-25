import {
  InteropTransferClassifier,
  type InteropTransferPluginMatcher,
} from '@l2beat/shared'
import {
  type Address32,
  assert,
  type InteropBridgeType,
  InteropBridgeTypeValues,
  type KnownInteropBridgeType,
  UnixTime,
} from '@l2beat/shared-pure'
import {
  type Expression,
  type ExpressionBuilder,
  type Insertable,
  type Selectable,
  type SqlBool,
  sql,
} from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { DB, InteropTransfer } from '../kysely/generated/types'

// Interop bridge types are stored in the database.
// If they are modified (e.g. renamed/removed), you MUST update
// the data already in the DB via a new migration.
const EXPECTED_DB_INTEROP_BRIDGE_TYPES = [
  'lockAndMint',
  'nonMinting',
  'burnAndMint',
  'unknown',
] as const
const _interopBridgeTypesMustMatchDbContract: typeof EXPECTED_DB_INTEROP_BRIDGE_TYPES =
  InteropBridgeTypeValues

function isInteropBridgeType(value: string): value is InteropBridgeType {
  return (InteropBridgeTypeValues as readonly string[]).includes(value)
}

/** How long raw `InteropTransfer` rows are kept before the cleaner drops them. */
export const INTEROP_TRANSFER_RETENTION = 7 * UnixTime.DAY

export interface InteropTransferRecord {
  plugin: string
  bridgeType: KnownInteropBridgeType | undefined
  transferId: string
  type: string
  duration: number | undefined
  timestamp: UnixTime
  srcTime: UnixTime | undefined
  srcChain: string
  srcTxHash: string | undefined
  srcLogIndex: number | undefined
  srcEventId: string | undefined
  srcTokenAddress: string | undefined
  srcRawAmount: bigint | undefined
  srcWasBurned: boolean | undefined
  srcAbstractTokenId: string | undefined
  srcSymbol: string | undefined
  srcAmount: number | undefined
  srcPrice: number | undefined
  srcValueUsd: number | undefined
  dstTime: UnixTime | undefined
  dstChain: string
  dstTxHash: string | undefined
  dstLogIndex: number | undefined
  dstEventId: string | undefined
  dstTokenAddress: string | undefined
  dstRawAmount: bigint | undefined
  dstWasMinted: boolean | undefined
  dstAbstractTokenId: string | undefined
  dstSymbol: string | undefined
  dstAmount: number | undefined
  dstPrice: number | undefined
  dstValueUsd: number | undefined
  isProcessed: boolean
}

export interface InteropTransferUpdate {
  srcAbstractTokenId: string | null
  srcSymbol: string | null
  srcPrice: number | null
  srcAmount: number | null
  srcValueUsd: number | null
  dstAbstractTokenId: string | null
  dstSymbol: string | null
  dstPrice: number | null
  dstAmount: number | null
  dstValueUsd: number | null
}

export interface InteropTransferFinancialsFilter {
  transferId?: string
  srcChain?: string
  srcTokenAddress?: string
  srcAbstractTokenId?: string
  srcSymbol?: string
  dstChain?: string
  dstTokenAddress?: string
  dstAbstractTokenId?: string
  dstSymbol?: string
  /** Inclusive lower bound for the transfer timestamp. */
  from?: UnixTime
  /** Inclusive upper bound for the transfer timestamp. */
  to?: UnixTime
}

/** Transfer timestamp interval with an exclusive lower and inclusive upper bound. */
export interface InteropTransferTimeRange {
  from: UnixTime
  to: UnixTime
}

export interface InteropTransferFinancialsStats {
  totalCount: number
  unprocessedCount: number
  missingSrcValueCount: number
  missingDstValueCount: number
  srcValueUsdSum: number
  dstValueUsdSum: number
}

export function hasAnyInteropTransferFinancialsFilter(
  filter: InteropTransferFinancialsFilter,
): boolean {
  return Object.values(filter).some((value) => value !== undefined)
}

export interface InteropTransferTokenAddress {
  chain: string
  address: string
}

export interface InteropTransferDeployedTokenPairStats {
  /** Absent when that side of the transfer is not the abstract token. */
  src?: InteropTransferTokenAddress
  dst?: InteropTransferTokenAddress
  transferCount: number
  transfersWithDurationCount: number
  totalDurationSum: number
  volume: number
}

export interface InteropTransferDeployedTokenPairStatsByToken
  extends InteropTransferDeployedTokenPairStats {
  abstractTokenId: string
}

/** One side of a plugin's transfers of a token: what they minted and burned. */
export interface InteropTransferSupplyChangeRecord {
  plugin: string
  chain: string
  tokenAddress: string
  /** Raw amount minted minus raw amount burned. */
  netMinted: bigint
  transferCount: number
  /** Transfers that do not say whether, or how much, they minted or burned. */
  unknownCount: number
  valueUsd: number
  unknownValueUsd: number
}

interface DeployedTokenPairStatsSelection {
  plugins: InteropTransferPluginMatcher[]
  sourceChains: string[]
  destinationChains: string[]
}

export interface InteropTransferTokenAddressBatch {
  latestSerialId: string | undefined
  transferCount: number
  tokenAddresses: InteropTransferTokenAddress[]
}

export interface InteropTransferBatch {
  latestSerialId: string | undefined
  transfers: InteropTransferRecord[]
}

/**
 * One row per unique combination of token pair and bridge-type evidence,
 * aggregated over all retained transfers. `sampleTransferId` is the id of an
 * arbitrary transfer belonging to the group, so callers that need a full
 * transfer row as evidence can fetch exactly one by primary key instead of
 * holding every transfer in memory.
 */
export interface InteropTokenRouteRecord {
  plugin: string
  srcChain: string
  srcTokenAddress: string | undefined
  dstChain: string
  dstTokenAddress: string | undefined
  bridgeType: KnownInteropBridgeType | undefined
  srcWasBurned: boolean | undefined
  dstWasMinted: boolean | undefined
  transferCount: number
  sampleTransferId: string
  /** Tx hashes of the sample transfer (the row behind `sampleTransferId`),
   * so route consumers can point a human at an explorer without loading the
   * full transfer row. */
  sampleSrcTxHash: string | undefined
  sampleDstTxHash: string | undefined
}

/** Lets a reader of new transfers know what it can rely on having seen. */
export interface InteropTransferReadMark {
  /** No transfer can still appear at or below this serial id. Undefined when a
   * writer is active, because serial ids are assigned before commit. */
  settledSerialId: string | undefined
  /** Changes when transfers are deleted, within about 10 seconds of it.
   * Undefined when the database cannot tell. */
  deletedCount: string | undefined
}

interface PartialAbstractTokenFilter {
  chain: string
  address: Address32
}

const CASE_INSENSITIVE_FINANCIALS_COLUMNS = [
  'srcTokenAddress',
  'srcAbstractTokenId',
  'srcSymbol',
  'dstTokenAddress',
  'dstAbstractTokenId',
  'dstSymbol',
] as const

export function toRecord(
  row: Selectable<InteropTransfer>,
): InteropTransferRecord {
  if (row.bridgeType !== null && !isInteropBridgeType(row.bridgeType)) {
    throw new Error(
      `Invalid interop transfer bridge type: ${row.bridgeType} for transfer ${row.transferId}`,
    )
  }

  return {
    plugin: row.plugin,
    transferId: row.transferId,
    type: row.type,
    bridgeType:
      row.bridgeType === null
        ? undefined
        : (row.bridgeType as KnownInteropBridgeType),
    duration: row.duration ?? undefined,
    timestamp: UnixTime.fromDate(row.timestamp),
    srcTime: row.srcTime ? UnixTime.fromDate(row.srcTime) : undefined,
    srcChain: row.srcChain,
    srcTxHash: row.srcTxHash ?? undefined,
    srcLogIndex: row.srcLogIndex ?? undefined,
    srcEventId: row.srcEventId ?? undefined,
    srcTokenAddress: row.srcTokenAddress ?? undefined,
    srcRawAmount: row.srcRawAmount ? BigInt(row.srcRawAmount) : undefined,
    srcWasBurned: row.srcWasBurned ?? undefined,
    srcAbstractTokenId: row.srcAbstractTokenId ?? undefined,
    srcSymbol: row.srcSymbol ?? undefined,
    srcAmount: row.srcAmount ?? undefined,
    srcPrice: row.srcPrice ?? undefined,
    srcValueUsd: row.srcValueUsd ?? undefined,
    dstTime: row.dstTime ? UnixTime.fromDate(row.dstTime) : undefined,
    dstChain: row.dstChain,
    dstTxHash: row.dstTxHash ?? undefined,
    dstLogIndex: row.dstLogIndex ?? undefined,
    dstEventId: row.dstEventId ?? undefined,
    dstTokenAddress: row.dstTokenAddress ?? undefined,
    dstRawAmount: row.dstRawAmount ? BigInt(row.dstRawAmount) : undefined,
    dstWasMinted: row.dstWasMinted ?? undefined,
    dstAbstractTokenId: row.dstAbstractTokenId ?? undefined,
    dstSymbol: row.dstSymbol ?? undefined,
    dstAmount: row.dstAmount ?? undefined,
    dstPrice: row.dstPrice ?? undefined,
    dstValueUsd: row.dstValueUsd ?? undefined,
    isProcessed: row.isProcessed,
  }
}

export function toRow(
  record: InteropTransferRecord,
): Insertable<InteropTransfer> {
  return {
    plugin: record.plugin,
    transferId: record.transferId,
    type: record.type,
    bridgeType: record.bridgeType,
    duration: record.duration ?? null,
    timestamp: UnixTime.toDate(record.timestamp),
    srcTime: record.srcTime ? UnixTime.toDate(record.srcTime) : null,
    srcChain: record.srcChain ?? null,
    srcTxHash: record.srcTxHash?.toLowerCase() ?? null,
    srcLogIndex: record.srcLogIndex ?? null,
    srcEventId: record.srcEventId ?? null,
    srcTokenAddress: record.srcTokenAddress,
    srcRawAmount: record.srcRawAmount?.toString(),
    srcWasBurned: record.srcWasBurned,
    srcAbstractTokenId: record.srcAbstractTokenId,
    srcSymbol: record.srcSymbol,
    srcAmount: record.srcAmount,
    srcPrice: record.srcPrice,
    srcValueUsd: record.srcValueUsd,
    dstTime: record.dstTime ? UnixTime.toDate(record.dstTime) : null,
    dstChain: record.dstChain ?? null,
    dstTxHash: record.dstTxHash?.toLowerCase() ?? null,
    dstLogIndex: record.dstLogIndex ?? null,
    dstEventId: record.dstEventId ?? null,
    dstTokenAddress: record.dstTokenAddress,
    dstRawAmount: record.dstRawAmount?.toString(),
    dstWasMinted: record.dstWasMinted,
    dstAbstractTokenId: record.dstAbstractTokenId,
    dstSymbol: record.dstSymbol,
    dstAmount: record.dstAmount,
    dstPrice: record.dstPrice,
    dstValueUsd: record.dstValueUsd,
    isProcessed: record.isProcessed,
  }
}

export interface InteropTransfersStatsRecord {
  plugin: string
  type: string
  count: number
  avgDuration: number
  srcValueSum: number
  dstValueSum: number
}

export interface InteropTransfersDetailedStatsRecord {
  plugin: string
  type: string
  srcChain: string
  dstChain: string
  count: number
  avgDuration: number
  srcValueSum: number
  dstValueSum: number
}

export interface InteropTransferPluginVolumeRecord {
  plugin: string
  count: number
  volumeUsd: number
}

export interface InteropSuspiciousTransferRecord extends InteropTransferRecord {
  valueDifferencePercent: number
}

/**
 * Transfers without a value come last in both directions. Rows equal on
 * `by` are ordered by timestamp, then transferId, in the same direction.
 */
export interface InteropTransferSort {
  by: 'timestamp' | 'valueUsd'
  desc: boolean
}

/** The last row of a page. Build it with `toInteropTransferCursor`. */
export interface InteropTransferCursor {
  timestamp: UnixTime
  transferId: string
  valueUsd: number | null
}

/**
 * The value a transfer is listed and sorted by: what was sent, or what was
 * received when the sent side has no price. `getProjectTransfersPage` sorts
 * by the same rule in SQL.
 */
export function getInteropTransferValueUsd(
  transfer: Pick<InteropTransferRecord, 'srcValueUsd' | 'dstValueUsd'>,
): number | undefined {
  return transfer.srcValueUsd ?? transfer.dstValueUsd
}

export function toInteropTransferCursor(
  transfer: InteropTransferRecord,
): InteropTransferCursor {
  return {
    timestamp: transfer.timestamp,
    transferId: transfer.transferId,
    valueUsd: getInteropTransferValueUsd(transfer) ?? null,
  }
}

export class InteropTransferRepository extends BaseRepository {
  async insertMany(records: InteropTransferRecord[]): Promise<number> {
    if (records.length === 0) return 0

    const rows = records.map(toRow)
    await this.batch(rows, 1_000, async (batch) => {
      await this.db.insertInto('InteropTransfer').values(batch).execute()
    })
    return rows.length
  }

  async getAll(): Promise<InteropTransferRecord[]> {
    const rows = await this.db
      .selectFrom('InteropTransfer')
      .selectAll()
      .execute()

    return rows.map(toRecord)
  }

  async getByFinancialsFilter(
    filter: InteropTransferFinancialsFilter,
    limit: number,
  ): Promise<InteropTransferRecord[]> {
    assert(limit > 0, 'limit must be a positive number')
    const rows = await this.db
      .selectFrom('InteropTransfer')
      .selectAll()
      .where((eb) => this.financialsFilterExpression(eb, filter))
      .orderBy('timestamp', 'desc')
      .orderBy('transferId', 'desc')
      .limit(limit)
      .execute()

    return rows.map(toRecord)
  }

  async getFinancialsStatsByFilter(
    filter: InteropTransferFinancialsFilter,
  ): Promise<InteropTransferFinancialsStats> {
    const row = await this.db
      .selectFrom('InteropTransfer')
      .select((eb) => [
        eb.fn.countAll().as('totalCount'),
        sql<string>`COUNT(*) FILTER (WHERE "isProcessed" = false)`.as(
          'unprocessedCount',
        ),
        sql<string>`COUNT(*) FILTER (WHERE "srcValueUsd" IS NULL)`.as(
          'missingSrcValueCount',
        ),
        sql<string>`COUNT(*) FILTER (WHERE "dstValueUsd" IS NULL)`.as(
          'missingDstValueCount',
        ),
        eb.fn
          .sum(eb.cast<number>('srcValueUsd', 'double precision'))
          .as('srcValueUsdSum'),
        eb.fn
          .sum(eb.cast<number>('dstValueUsd', 'double precision'))
          .as('dstValueUsdSum'),
      ])
      .where((eb) => this.financialsFilterExpression(eb, filter))
      .executeTakeFirst()

    return {
      totalCount: Number(row?.totalCount ?? 0),
      unprocessedCount: Number(row?.unprocessedCount ?? 0),
      missingSrcValueCount: Number(row?.missingSrcValueCount ?? 0),
      missingDstValueCount: Number(row?.missingDstValueCount ?? 0),
      srcValueUsdSum: Number(row?.srcValueUsdSum ?? 0),
      dstValueUsdSum: Number(row?.dstValueUsdSum ?? 0),
    }
  }

  /**
   * One statement on purpose. The highest id comes from the snapshot taken when
   * it starts and the locks are read after that. An insert locks the table
   * before it takes a serial id and until it commits, so with no lock held
   * every lower id is committed or will never be used.
   * A replica sees neither the locks nor the deletions of the primary.
   */
  async getReadMark(): Promise<InteropTransferReadMark> {
    const { rows } = await sql<{
      latestSerialId: string | null
      hasWriter: boolean
      isReplica: boolean
      deletedCount: string
    }>`
      SELECT
        (SELECT max("serialId") FROM "InteropTransfer") AS "latestSerialId",
        EXISTS (
          SELECT FROM pg_locks
          WHERE relation = '"InteropTransfer"'::regclass
            AND database = (
              SELECT oid FROM pg_database WHERE datname = current_database()
            )
            AND mode = 'RowExclusiveLock'
        ) AS "hasWriter",
        pg_is_in_recovery() AS "isReplica",
        pg_stat_get_tuples_deleted('"InteropTransfer"'::regclass) AS "deletedCount"
    `.execute(this.db)
    const row = rows[0]
    if (!row || row.isReplica) {
      return { settledSerialId: undefined, deletedCount: undefined }
    }
    return {
      settledSerialId: row.hasWriter
        ? undefined
        : (row.latestSerialId ?? undefined),
      deletedCount: row.deletedCount,
    }
  }

  async getTokenRoutes(range?: {
    /** Exclusive. */
    afterSerialId?: string
    /** Inclusive. */
    upToSerialId?: string
  }): Promise<InteropTokenRouteRecord[]> {
    const { afterSerialId, upToSerialId } = range ?? {}
    const groupColumns = [
      'plugin',
      'srcChain',
      'srcTokenAddress',
      'dstChain',
      'dstTokenAddress',
      'bridgeType',
      'srcWasBurned',
      'dstWasMinted',
    ] as const

    // The sample tx hashes must come from the same row as `sampleTransferId`
    // (mixing max() per column would stitch hashes from different transfers),
    // hence the join back on the primary key instead of extra aggregates.
    // Transfer ids are random, so a bare max() would pick an arbitrary row;
    // groups can mix fully hashed transfers with partially observed ones
    // (a side's token address comes from the message payload even when its
    // event — and thus tx hash — was never seen), so prefer a fully hashed
    // sample, then any hashed one, before settling for an arbitrary row.
    const rows = await this.db
      .with('route', (qb) =>
        qb
          .selectFrom('InteropTransfer')
          .select((eb) => [
            ...groupColumns,
            eb.fn.countAll().as('transferCount'),
            eb.fn
              .coalesce(
                eb.fn
                  .max('transferId')
                  .filterWhere('srcTxHash', 'is not', null)
                  .filterWhere('dstTxHash', 'is not', null),
                eb.fn
                  .max('transferId')
                  .filterWhere((eb) =>
                    eb.or([
                      eb('srcTxHash', 'is not', null),
                      eb('dstTxHash', 'is not', null),
                    ]),
                  ),
                eb.fn.max('transferId'),
              )
              .as('sampleTransferId'),
          ])
          .$if(afterSerialId !== undefined, (qb) =>
            qb.where('serialId', '>', afterSerialId as string),
          )
          .$if(upToSerialId !== undefined, (qb) =>
            qb.where('serialId', '<=', upToSerialId as string),
          )
          .groupBy([...groupColumns]),
      )
      .selectFrom('route')
      .innerJoin(
        'InteropTransfer as sample',
        'sample.transferId',
        'route.sampleTransferId',
      )
      .select([
        ...groupColumns.map((column) => `route.${column}` as const),
        'route.transferCount',
        'route.sampleTransferId',
        'sample.srcTxHash as sampleSrcTxHash',
        'sample.dstTxHash as sampleDstTxHash',
      ])
      .execute()

    return rows.map((row) => {
      if (row.bridgeType !== null && !isInteropBridgeType(row.bridgeType)) {
        throw new Error(
          `Invalid interop transfer bridge type: ${row.bridgeType} for transfer ${row.sampleTransferId}`,
        )
      }

      return {
        plugin: row.plugin,
        srcChain: row.srcChain,
        srcTokenAddress: row.srcTokenAddress ?? undefined,
        dstChain: row.dstChain,
        dstTokenAddress: row.dstTokenAddress ?? undefined,
        bridgeType:
          row.bridgeType === null
            ? undefined
            : (row.bridgeType as KnownInteropBridgeType),
        srcWasBurned: row.srcWasBurned ?? undefined,
        dstWasMinted: row.dstWasMinted ?? undefined,
        transferCount: Number(row.transferCount),
        sampleTransferId: row.sampleTransferId,
        sampleSrcTxHash: row.sampleSrcTxHash ?? undefined,
        sampleDstTxHash: row.sampleDstTxHash ?? undefined,
      }
    })
  }

  async findByTransferId(
    transferId: string,
  ): Promise<InteropTransferRecord | undefined> {
    const row = await this.db
      .selectFrom('InteropTransfer')
      .selectAll()
      .where('transferId', '=', transferId)
      .executeTakeFirst()

    return row ? toRecord(row) : undefined
  }

  async getByRange(
    from: UnixTime,
    to: UnixTime,
  ): Promise<InteropTransferRecord[]> {
    const rows = await this.db
      .selectFrom('InteropTransfer')
      .where('timestamp', '>', UnixTime.toDate(from))
      .where('timestamp', '<=', UnixTime.toDate(to))
      .selectAll()
      .execute()

    return rows.map(toRecord)
  }

  async getByType(
    type: string,
    options: {
      plugin?: string
      srcChain?: string
      dstChain?: string
      timeRange?: InteropTransferTimeRange
    } = {},
  ): Promise<InteropTransferRecord[]> {
    let query = this.db.selectFrom('InteropTransfer').where('type', '=', type)

    if (options.plugin !== undefined) {
      query = query.where('plugin', '=', options.plugin)
    }

    if (options.srcChain !== undefined) {
      query = query.where('srcChain', '=', options.srcChain)
    }

    if (options.dstChain !== undefined) {
      query = query.where('dstChain', '=', options.dstChain)
    }

    if (options.timeRange !== undefined) {
      query = query
        .where('timestamp', '>', UnixTime.toDate(options.timeRange.from))
        .where('timestamp', '<=', UnixTime.toDate(options.timeRange.to))
    }

    const rows = await query.orderBy('timestamp', 'desc').selectAll().execute()

    return rows.map(toRecord)
  }

  async getValueMismatchTransfers(options: {
    minimumLargerSideValueUsd: number
    minimumValueRatio: number
    timeRange?: InteropTransferTimeRange
  }): Promise<InteropSuspiciousTransferRecord[]> {
    assert(
      options.minimumLargerSideValueUsd > 0,
      'minimumLargerSideValueUsd must be a positive number',
    )
    assert(
      options.minimumValueRatio >= 1,
      'minimumValueRatio must be at least 1',
    )

    // A value that was not believed is not stored, but its price and amount are.
    const srcValueUsd = sql<
      number | null
    >`COALESCE("srcValueUsd"::numeric, ("srcPrice"::double precision * "srcAmount")::numeric)`
    const dstValueUsd = sql<
      number | null
    >`COALESCE("dstValueUsd"::numeric, ("dstPrice"::double precision * "dstAmount")::numeric)`
    const maxSideValueUsd = sql<number>`
      GREATEST(ABS(${srcValueUsd}), ABS(${dstValueUsd}))
    `
    const minSideValueUsd = sql<number>`
      LEAST(ABS(${srcValueUsd}), ABS(${dstValueUsd}))
    `
    const valueDifferencePercent = sql<number>`
      CASE
        WHEN ${maxSideValueUsd} = 0 THEN 0
        ELSE ((${maxSideValueUsd} - ${minSideValueUsd}) / ${maxSideValueUsd}) * 100
      END
    `

    let query = this.db
      .selectFrom('InteropTransfer')
      .selectAll()
      .select([
        srcValueUsd.as('srcSideValueUsd'),
        dstValueUsd.as('dstSideValueUsd'),
        valueDifferencePercent.as('valueDifferencePercent'),
      ])
      .where(srcValueUsd, 'is not', null)
      .where(dstValueUsd, 'is not', null)
      .where(
        sql<boolean>`${maxSideValueUsd} >= ${options.minimumLargerSideValueUsd}`,
      )
      .where(
        sql<boolean>`${minSideValueUsd} * ${options.minimumValueRatio} <= ${maxSideValueUsd}`,
      )

    if (options.timeRange !== undefined) {
      query = query
        .where('timestamp', '>', UnixTime.toDate(options.timeRange.from))
        .where('timestamp', '<=', UnixTime.toDate(options.timeRange.to))
    }

    const rows = await query
      .orderBy(valueDifferencePercent, 'desc')
      .orderBy('timestamp', 'desc')
      .orderBy('transferId', 'desc')
      .execute()

    return rows.map((row) => ({
      ...toRecord(row),
      srcValueUsd: Number(row.srcSideValueUsd),
      dstValueUsd: Number(row.dstSideValueUsd),
      valueDifferencePercent: Number(row.valueDifferencePercent ?? 0),
    }))
  }

  async getProjectTransfers(options: {
    plugins: string[]
    snapshotTimestamp: UnixTime
    sourceChains: string[]
    destinationChains: string[]
  }): Promise<InteropTransferRecord[]> {
    if (
      options.plugins.length === 0 ||
      options.sourceChains.length === 0 ||
      options.destinationChains.length === 0
    ) {
      return []
    }

    const from = options.snapshotTimestamp - UnixTime.DAY
    const rows = await this.db
      .selectFrom('InteropTransfer')
      .selectAll()
      .where('timestamp', '>', UnixTime.toDate(from))
      .where('timestamp', '<=', UnixTime.toDate(options.snapshotTimestamp))
      .where('plugin', 'in', options.plugins)
      .where('srcChain', 'in', options.sourceChains)
      .where('dstChain', 'in', options.destinationChains)
      .whereRef('srcChain', '!=', 'dstChain')
      .orderBy('timestamp', 'desc')
      .orderBy('transferId', 'desc')
      .execute()

    return rows.map(toRecord)
  }

  async getProjectTransfersPage(options: {
    plugins: string[]
    snapshotTimestamp: UnixTime
    sourceChains: string[]
    destinationChains: string[]
    abstractTokenId?: string
    /** Newest first when omitted. */
    sort?: InteropTransferSort
    /** The last row of the previous page, read under the same `sort`. */
    cursor?: InteropTransferCursor
    limit: number
  }): Promise<InteropTransferRecord[]> {
    if (
      options.plugins.length === 0 ||
      options.sourceChains.length === 0 ||
      options.destinationChains.length === 0 ||
      options.limit <= 0
    ) {
      return []
    }

    const from = options.snapshotTimestamp - UnixTime.DAY
    let query = this.db
      .selectFrom('InteropTransfer')
      .selectAll()
      .where('timestamp', '>', UnixTime.toDate(from))
      .where('timestamp', '<=', UnixTime.toDate(options.snapshotTimestamp))
      .where('plugin', 'in', options.plugins)
      .where('srcChain', 'in', options.sourceChains)
      .where('dstChain', 'in', options.destinationChains)
      .whereRef('srcChain', '!=', 'dstChain')

    const abstractTokenId = options.abstractTokenId
    if (abstractTokenId !== undefined) {
      query = query.where((eb) =>
        eb.or([
          eb('srcAbstractTokenId', '=', abstractTokenId),
          eb('dstAbstractTokenId', '=', abstractTokenId),
        ]),
      )
    }

    const sort = options.sort ?? { by: 'timestamp', desc: true }
    const direction = sort.desc ? 'desc' : 'asc'
    // A transfer without a value sorts as the lowest value when the highest
    // come first, and as the highest when the lowest do: last either way.
    const noValue = sort.desc ? '-Infinity' : 'Infinity'
    const valueUsd = sql<number>`coalesce("srcValueUsd", "dstValueUsd", ${noValue}::real)`

    const cursor = options.cursor
    if (cursor) {
      const after = sort.desc ? '<' : '>'
      const timestamp = UnixTime.toDate(cursor.timestamp)
      // Compared as `real`, the column's type: as a double the value read
      // from a row would not equal that row's own value.
      const cursorValueUsd = sql<number>`${cursor.valueUsd ?? noValue}::real`
      query = query.where((eb) =>
        sort.by === 'valueUsd'
          ? eb(
              eb.refTuple(valueUsd, 'timestamp', 'transferId'),
              after,
              eb.tuple(cursorValueUsd, timestamp, cursor.transferId),
            )
          : eb(
              eb.refTuple('timestamp', 'transferId'),
              after,
              eb.tuple(timestamp, cursor.transferId),
            ),
      )
    }

    if (sort.by === 'valueUsd') {
      query = query.orderBy(valueUsd, direction)
    }
    const rows = await query
      .orderBy('timestamp', direction)
      .orderBy('transferId', direction)
      .limit(options.limit)
      .execute()

    return rows.map(toRecord)
  }

  async getUnprocessed(limit?: number) {
    let query = this.db
      .selectFrom('InteropTransfer')
      .where('isProcessed', '=', false)
      .selectAll()

    if (limit !== undefined) {
      query = query.limit(limit)
    }

    const rows = await query.execute()

    return rows.map(toRecord)
  }

  async getTokenAddressesAfterSerialId(
    serialId: string,
  ): Promise<InteropTransferTokenAddressBatch> {
    const rows = await this.db
      .selectFrom('InteropTransfer')
      .select([
        'serialId',
        'srcChain',
        'srcTokenAddress',
        'dstChain',
        'dstTokenAddress',
      ])
      .where('serialId', '>', serialId)
      .orderBy('serialId', 'asc')
      .execute()

    const tokenAddresses = new Map<string, InteropTransferTokenAddress>()
    for (const row of rows) {
      if (row.srcTokenAddress) {
        const address = { chain: row.srcChain, address: row.srcTokenAddress }
        tokenAddresses.set(`${address.chain}:${address.address}`, address)
      }
      if (row.dstTokenAddress) {
        const address = { chain: row.dstChain, address: row.dstTokenAddress }
        tokenAddresses.set(`${address.chain}:${address.address}`, address)
      }
    }

    return {
      latestSerialId: rows.at(-1)?.serialId,
      transferCount: rows.length,
      tokenAddresses: Array.from(tokenAddresses.values()),
    }
  }

  async getAfterSerialId(
    serialId: string,
    limit: number,
  ): Promise<InteropTransferBatch> {
    const rows = await this.db
      .selectFrom('InteropTransfer')
      .selectAll()
      .where('serialId', '>', serialId)
      .orderBy('serialId', 'asc')
      .limit(limit)
      .execute()

    return {
      latestSerialId: rows.at(-1)?.serialId,
      transfers: rows.map(toRecord),
    }
  }

  async getWithPartialAbstractTokenIds(): Promise<InteropTransferRecord[]> {
    const rows = await this.getPartialAbstractTokenIdsQuery()
      .orderBy('timestamp', 'desc')
      .execute()

    return rows.map(toRecord)
  }

  async getWithPartialAbstractTokenIdsForToken(
    filter: PartialAbstractTokenFilter,
  ): Promise<InteropTransferRecord[]> {
    const rows = await this.getPartialAbstractTokenIdsQuery()
      .where((eb) =>
        eb.or([
          eb.and([
            eb('srcChain', '=', filter.chain),
            eb('srcTokenAddress', '=', filter.address),
          ]),
          eb.and([
            eb('dstChain', '=', filter.chain),
            eb('dstTokenAddress', '=', filter.address),
          ]),
        ]),
      )
      .orderBy('timestamp', 'desc')
      .execute()

    return rows.map(toRecord)
  }

  private getPartialAbstractTokenIdsQuery() {
    return this.db
      .selectFrom('InteropTransfer')
      .selectAll()
      .where((eb) =>
        eb.or([
          eb.and([
            eb('srcAbstractTokenId', 'is', null),
            eb('dstAbstractTokenId', 'is not', null),
          ]),
          eb.and([
            eb('srcAbstractTokenId', 'is not', null),
            eb('dstAbstractTokenId', 'is', null),
          ]),
        ]),
      )
  }

  async updateManyFinancials(
    updates: { id: string; update: InteropTransferUpdate }[],
  ): Promise<void> {
    if (updates.length === 0) {
      return
    }

    // unnest instead of a VALUES list: each column binds as a single array
    // parameter, so the statement stays within Postgres' 65535 parameter
    // limit regardless of the number of rows.
    const v = sql<{ transferId: string } & InteropTransferUpdate>`unnest(
      ${updates.map((u) => u.id)}::varchar[],
      ${updates.map((u) => u.update.srcAbstractTokenId)}::varchar[],
      ${updates.map((u) => u.update.srcSymbol)}::varchar[],
      ${updates.map((u) => u.update.srcPrice)}::real[],
      ${updates.map((u) => u.update.srcAmount)}::real[],
      ${updates.map((u) => u.update.srcValueUsd)}::real[],
      ${updates.map((u) => u.update.dstAbstractTokenId)}::varchar[],
      ${updates.map((u) => u.update.dstSymbol)}::varchar[],
      ${updates.map((u) => u.update.dstPrice)}::real[],
      ${updates.map((u) => u.update.dstAmount)}::real[],
      ${updates.map((u) => u.update.dstValueUsd)}::real[]
    )`.as<'v'>(
      sql`v(
        "transferId",
        "srcAbstractTokenId", "srcSymbol", "srcPrice", "srcAmount", "srcValueUsd",
        "dstAbstractTokenId", "dstSymbol", "dstPrice", "dstAmount", "dstValueUsd"
      )`,
    )

    await this.db
      .updateTable('InteropTransfer')
      .from(v)
      .set((eb) => ({
        srcAbstractTokenId: eb.ref('v.srcAbstractTokenId'),
        srcSymbol: eb.ref('v.srcSymbol'),
        srcPrice: eb.ref('v.srcPrice'),
        srcAmount: eb.ref('v.srcAmount'),
        srcValueUsd: eb.ref('v.srcValueUsd'),
        dstAbstractTokenId: eb.ref('v.dstAbstractTokenId'),
        dstSymbol: eb.ref('v.dstSymbol'),
        dstPrice: eb.ref('v.dstPrice'),
        dstAmount: eb.ref('v.dstAmount'),
        dstValueUsd: eb.ref('v.dstValueUsd'),
        isProcessed: true,
      }))
      .whereRef('InteropTransfer.transferId', '=', 'v.transferId')
      .execute()
  }

  async markAllAsUnprocessed(): Promise<number> {
    const result = await this.db
      .updateTable('InteropTransfer')
      .set({ isProcessed: false })
      .where('isProcessed', '=', true)
      .executeTakeFirst()

    return Number(result.numUpdatedRows)
  }

  async markAsUnprocessedByFinancialsFilter(
    filter: InteropTransferFinancialsFilter,
  ): Promise<number> {
    const result = await this.db
      .updateTable('InteropTransfer')
      .set({ isProcessed: false })
      .where('isProcessed', '=', true)
      .where((eb) => this.financialsFilterExpression(eb, filter))
      .executeTakeFirst()

    return Number(result.numUpdatedRows)
  }

  async getUnidentifiedTokensSince(
    since: UnixTime,
  ): Promise<InteropTransferTokenAddress[]> {
    const rows = await this.db
      .selectFrom('InteropTransfer')
      .select(['srcChain as chain', 'srcTokenAddress as address'])
      .where((eb) => this.unidentifiedSince(eb, 'src', since))
      .union((eb) =>
        eb
          .selectFrom('InteropTransfer')
          .select(['dstChain as chain', 'dstTokenAddress as address'])
          .where((eb) => this.unidentifiedSince(eb, 'dst', since)),
      )
      .execute()

    return rows.flatMap((row) =>
      row.address === null ? [] : [{ chain: row.chain, address: row.address }],
    )
  }

  async markUnidentifiedAsUnprocessed(
    tokens: InteropTransferTokenAddress[],
    since: UnixTime,
  ): Promise<number> {
    if (tokens.length === 0) {
      return 0
    }

    const result = await this.db
      .updateTable('InteropTransfer')
      .set({ isProcessed: false })
      .where((eb) => {
        const pairs = tokens.map((t) => eb.tuple(t.chain, t.address))
        return eb.or([
          eb.and([
            this.unidentifiedSince(eb, 'src', since),
            eb(eb.refTuple('srcChain', 'srcTokenAddress'), 'in', pairs),
          ]),
          eb.and([
            this.unidentifiedSince(eb, 'dst', since),
            eb(eb.refTuple('dstChain', 'dstTokenAddress'), 'in', pairs),
          ]),
        ])
      })
      .executeTakeFirst()

    return Number(result.numUpdatedRows)
  }

  // A side without a raw amount gets no abstract token id even when its token
  // is known, so it is left out to keep reprocessing from repeating forever.
  private unidentifiedSince(
    eb: ExpressionBuilder<DB, 'InteropTransfer'>,
    side: 'src' | 'dst',
    since: UnixTime,
  ): Expression<SqlBool> {
    return eb.and([
      eb('isProcessed', '=', true),
      eb('timestamp', '>=', UnixTime.toDate(since)),
      eb(`${side}AbstractTokenId`, 'is', null),
      eb(`${side}TokenAddress`, 'is not', null),
      eb(`${side}RawAmount`, 'is not', null),
    ])
  }

  private financialsFilterExpression(
    eb: ExpressionBuilder<DB, 'InteropTransfer'>,
    filter: InteropTransferFinancialsFilter,
  ): Expression<SqlBool> {
    assert(
      hasAnyInteropTransferFinancialsFilter(filter),
      'At least one filter is required',
    )

    const conditions: Expression<SqlBool>[] = []
    if (filter.transferId !== undefined) {
      conditions.push(eb('transferId', '=', filter.transferId))
    }
    if (filter.srcChain !== undefined) {
      conditions.push(eb('srcChain', '=', filter.srcChain))
    }
    if (filter.dstChain !== undefined) {
      conditions.push(eb('dstChain', '=', filter.dstChain))
    }
    for (const column of CASE_INSENSITIVE_FINANCIALS_COLUMNS) {
      const value = filter[column]
      if (value !== undefined) {
        conditions.push(
          eb(eb.fn<string>('lower', [column]), '=', value.toLowerCase()),
        )
      }
    }
    if (filter.from !== undefined) {
      conditions.push(eb('timestamp', '>=', UnixTime.toDate(filter.from)))
    }
    if (filter.to !== undefined) {
      conditions.push(eb('timestamp', '<=', UnixTime.toDate(filter.to)))
    }

    return eb.and(conditions)
  }

  async getStats(
    timeRange?: InteropTransferTimeRange,
  ): Promise<InteropTransfersStatsRecord[]> {
    let query = this.db
      .selectFrom('InteropTransfer')
      .select((eb) => [
        'plugin',
        'type',
        eb.fn.countAll().as('count'),
        eb.fn.avg('duration').as('avgDuration'),
        eb.fn
          .sum(eb.cast<number>('srcValueUsd', 'double precision'))
          .as('srcValueSum'),
        eb.fn
          .sum(eb.cast<number>('dstValueUsd', 'double precision'))
          .as('dstValueSum'),
      ])

    if (timeRange !== undefined) {
      query = query
        .where('timestamp', '>', UnixTime.toDate(timeRange.from))
        .where('timestamp', '<=', UnixTime.toDate(timeRange.to))
    }

    const overallStats = await query.groupBy(['plugin', 'type']).execute()

    return overallStats.map((overall) => ({
      plugin: overall.plugin,
      type: overall.type,
      count: Number(overall.count),
      avgDuration: Number(overall.avgDuration),
      srcValueSum: Number(overall.srcValueSum),
      dstValueSum: Number(overall.dstValueSum),
    }))
  }

  /**
   * Transfer count and volume per plugin. A transfer's volume is the larger of
   * its two sides, taken per transfer, so a one-sided transfer counts in full.
   */
  async getVolumeByPlugin(
    timeRange: InteropTransferTimeRange,
  ): Promise<InteropTransferPluginVolumeRecord[]> {
    const rows = await this.db
      .selectFrom('InteropTransfer')
      .select((eb) => [
        'plugin',
        eb.fn.countAll().as('count'),
        sql<
          number | null
        >`SUM(GREATEST("srcValueUsd", "dstValueUsd")::double precision)`.as(
          'volumeUsd',
        ),
      ])
      .where('timestamp', '>', UnixTime.toDate(timeRange.from))
      .where('timestamp', '<=', UnixTime.toDate(timeRange.to))
      .groupBy('plugin')
      .execute()

    return rows.map((row) => ({
      plugin: row.plugin,
      count: Number(row.count),
      volumeUsd: Number(row.volumeUsd ?? 0),
    }))
  }

  async getDetailedStats(
    timeRange?: InteropTransferTimeRange,
  ): Promise<InteropTransfersDetailedStatsRecord[]> {
    let query = this.db
      .selectFrom('InteropTransfer')
      .select((eb) => [
        'plugin',
        'type',
        'srcChain',
        'dstChain',
        eb.fn.countAll().as('count'),
        eb.fn.avg('duration').as('avgDuration'),
        eb.fn
          .sum(eb.cast<number>('srcValueUsd', 'double precision'))
          .as('srcValueSum'),
        eb.fn
          .sum(eb.cast<number>('dstValueUsd', 'double precision'))
          .as('dstValueSum'),
      ])
      .where('srcChain', 'is not', null)
      .where('dstChain', 'is not', null)

    if (timeRange !== undefined) {
      query = query
        .where('timestamp', '>', UnixTime.toDate(timeRange.from))
        .where('timestamp', '<=', UnixTime.toDate(timeRange.to))
    }

    const chainStats = await query
      .groupBy(['plugin', 'type', 'srcChain', 'dstChain'])
      .execute()

    return chainStats.map((chain) => {
      assert(chain.srcChain && chain.dstChain)
      return {
        plugin: chain.plugin,
        type: chain.type,
        srcChain: chain.srcChain,
        dstChain: chain.dstChain,
        count: Number(chain.count),
        avgDuration: Number(chain.avgDuration),
        srcValueSum: Number(chain.srcValueSum),
        dstValueSum: Number(chain.dstValueSum),
      }
    })
  }

  /**
   * Eligible crosschain transfers, counted once per deployed-token pair and
   * abstract token even when several project configs match. Volume uses
   * getInteropTransferValue's convention; only the token's own sides are kept.
   */
  async getAllDeployedTokenPairStats(
    timeRange: InteropTransferTimeRange,
    selection: DeployedTokenPairStatsSelection,
  ): Promise<InteropTransferDeployedTokenPairStatsByToken[]> {
    if (
      selection.plugins.length === 0 ||
      selection.sourceChains.length === 0 ||
      selection.destinationChains.length === 0
    ) {
      return []
    }

    // Keep every classifier input in the grouping so matching a group is
    // equivalent to matching each transfer. Event presence is enough for the
    // one-sided exception; representative IDs avoid grouping per transfer.
    const groupColumns = [
      'plugin',
      'bridgeType',
      'srcChain',
      'dstChain',
      'srcTokenAddress',
      'dstTokenAddress',
      'srcAbstractTokenId',
      'dstAbstractTokenId',
      'srcWasBurned',
      'dstWasMinted',
    ] as const
    const rows = await this.db
      .selectFrom('InteropTransfer')
      .select((eb) => [
        ...groupColumns,
        eb.fn.min('srcEventId').as('srcEventId'),
        eb.fn.min('dstEventId').as('dstEventId'),
        eb.fn.countAll().as('transferCount'),
        eb.fn.count('duration').as('transfersWithDurationCount'),
        eb.fn.sum('duration').as('totalDurationSum'),
        sql<number>`COALESCE(SUM(GREATEST("srcValueUsd", "dstValueUsd")::double precision), 0)`.as(
          'volume',
        ),
      ])
      .where('timestamp', '>', UnixTime.toDate(timeRange.from))
      .where('timestamp', '<=', UnixTime.toDate(timeRange.to))
      .where('plugin', 'in', [
        ...new Set(selection.plugins.map((p) => p.plugin)),
      ])
      .where('srcChain', 'in', selection.sourceChains)
      .where('dstChain', 'in', selection.destinationChains)
      .whereRef('srcChain', '!=', 'dstChain')
      .where((eb) =>
        eb.or([
          eb('srcAbstractTokenId', 'is not', null),
          eb('dstAbstractTokenId', 'is not', null),
        ]),
      )
      .groupBy([
        ...groupColumns,
        sql`"srcEventId" IS NULL`,
        sql`"dstEventId" IS NULL`,
      ])
      .execute()

    const matches = new InteropTransferClassifier().createMatcher(
      selection.plugins,
    )
    const pairs = new Map<
      string,
      InteropTransferDeployedTokenPairStatsByToken
    >()
    for (const row of rows) {
      assert(
        row.bridgeType === null || isInteropBridgeType(row.bridgeType),
        'Invalid interop transfer bridge type',
      )
      if (
        !matches({
          plugin: row.plugin,
          bridgeType: (row.bridgeType ?? undefined) as
            | KnownInteropBridgeType
            | undefined,
          srcChain: row.srcChain,
          dstChain: row.dstChain,
          srcAbstractTokenId: row.srcAbstractTokenId ?? undefined,
          dstAbstractTokenId: row.dstAbstractTokenId ?? undefined,
          srcWasBurned: row.srcWasBurned ?? undefined,
          dstWasMinted: row.dstWasMinted ?? undefined,
          srcEventId: row.srcEventId ?? undefined,
          dstEventId: row.dstEventId ?? undefined,
        })
      )
        continue

      for (const abstractTokenId of new Set([
        row.srcAbstractTokenId,
        row.dstAbstractTokenId,
      ])) {
        if (!abstractTokenId) continue
        const src =
          row.srcAbstractTokenId === abstractTokenId && row.srcTokenAddress
            ? { chain: row.srcChain, address: row.srcTokenAddress }
            : undefined
        const dst =
          row.dstAbstractTokenId === abstractTokenId && row.dstTokenAddress
            ? { chain: row.dstChain, address: row.dstTokenAddress }
            : undefined
        const key = JSON.stringify([abstractTokenId, src, dst])
        const pair = pairs.get(key) ?? {
          abstractTokenId,
          ...(src ? { src } : {}),
          ...(dst ? { dst } : {}),
          transferCount: 0,
          transfersWithDurationCount: 0,
          totalDurationSum: 0,
          volume: 0,
        }
        pair.transferCount += Number(row.transferCount)
        pair.transfersWithDurationCount += Number(
          row.transfersWithDurationCount,
        )
        pair.totalDurationSum += Number(row.totalDurationSum ?? 0)
        pair.volume += Number(row.volume)
        pairs.set(key, pair)
      }
    }
    return [...pairs.values()]
  }

  /**
   * Sums each transfer side whose own time is at or after `since`. A side
   * with no minted or burned flag counts as unknown, unless the plugin says
   * the bridge does not mint.
   */
  async getSupplyChangesSince(
    since: UnixTime,
  ): Promise<InteropTransferSupplyChangeRecord[]> {
    const from = UnixTime.toDate(since)
    const result = await sql<{
      plugin: string
      chain: string
      tokenAddress: string
      netMinted: string
      transferCount: string
      unknownCount: string
      valueUsd: number
      unknownValueUsd: number
    }>`
      WITH "Side" AS (
        SELECT
          t."plugin",
          side.*,
          side."changed" IS NULL
            OR (side."changed" AND side."change" IS NULL) AS "unknown"
        FROM "InteropTransfer" t
        CROSS JOIN LATERAL (
          VALUES
            (
              t."srcChain",
              t."srcTokenAddress",
              COALESCE(t."srcTime", t."timestamp"),
              -t."srcRawAmount",
              t."srcWasBurned",
              t."srcValueUsd"::double precision
            ),
            (
              t."dstChain",
              t."dstTokenAddress",
              COALESCE(t."dstTime", t."timestamp"),
              t."dstRawAmount",
              t."dstWasMinted",
              t."dstValueUsd"::double precision
            )
        ) AS side("chain", "tokenAddress", "time", "change", "changed", "valueUsd")
        WHERE t."timestamp" >= ${from}
          AND side."time" >= ${from}
          AND side."tokenAddress" IS NOT NULL
      )
      SELECT
        "plugin",
        "chain",
        "tokenAddress",
        COALESCE(SUM("change") FILTER (WHERE "changed"), 0) AS "netMinted",
        COUNT(*) AS "transferCount",
        COUNT(*) FILTER (WHERE "unknown") AS "unknownCount",
        COALESCE(SUM("valueUsd"), 0) AS "valueUsd",
        COALESCE(SUM("valueUsd") FILTER (WHERE "unknown"), 0) AS "unknownValueUsd"
      FROM "Side"
      GROUP BY "plugin", "chain", "tokenAddress"
    `.execute(this.db)

    return result.rows.map((row) => ({
      plugin: row.plugin,
      chain: row.chain,
      tokenAddress: row.tokenAddress,
      netMinted: BigInt(row.netMinted),
      transferCount: Number(row.transferCount),
      unknownCount: Number(row.unknownCount),
      valueUsd: Number(row.valueUsd),
      unknownValueUsd: Number(row.unknownValueUsd),
    }))
  }

  async getExistingItems(
    items: { srcTxHash: string; dstTxHash: string }[],
  ): Promise<InteropTransferRecord[]> {
    if (items.length === 0) return []

    const rows = await this.db
      .selectFrom('InteropTransfer')
      .selectAll()
      .where((eb) =>
        eb.or(
          items.map((item) =>
            eb.and([
              eb('srcTxHash', '=', item.srcTxHash.toLowerCase()),
              eb('dstTxHash', '=', item.dstTxHash.toLowerCase()),
            ]),
          ),
        ),
      )
      .execute()
    return rows.map(toRecord)
  }

  async deleteBefore(timestamp: UnixTime): Promise<number> {
    const result = await this.db
      .deleteFrom('InteropTransfer')
      .where('timestamp', '<', UnixTime.toDate(timestamp))
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteForPlugin(plugin: string): Promise<number> {
    const result = await this.db
      .deleteFrom('InteropTransfer')
      .where('plugin', '=', plugin)
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db
      .deleteFrom('InteropTransfer')
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
