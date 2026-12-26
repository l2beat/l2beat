import { UnixTime, type UnixTimePeriod } from '@l2beat/shared-pure'
import type { Insertable, Selectable } from 'kysely'
import { sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { PrivacyFlowEvent } from '../kysely/generated/types'

export type PrivacyFlowDirection = 'deposit' | 'withdrawal'

export interface PrivacyFlowEventRecord {
  configurationId: string
  projectId: string
  bucketId: string
  chain: string
  direction: PrivacyFlowDirection
  timestamp: UnixTime
  blockNumber: number
  txHash: string
  logIndex: number
  count: number
  amount: bigint
  priceId: string
  valueUsd: number
}

export interface PrivacyFlowBucketRecord {
  projectId: string
  bucketId: string
  timestamp: UnixTime
  depositCount: number
  withdrawalCount: number
  depositAmount: bigint
  withdrawalAmount: bigint
  depositValueUsd: number
  withdrawalValueUsd: number
}

/** The flows of all the requested projects and buckets in one period. */
export type PrivacyFlowPeriodRecord = Pick<
  PrivacyFlowBucketRecord,
  | 'timestamp'
  | 'depositCount'
  | 'withdrawalCount'
  | 'depositValueUsd'
  | 'withdrawalValueUsd'
>

export interface PrivacyFlowBucketTotalRecord {
  projectId: string
  bucketId: string
  depositCount: number
  withdrawalCount: number
  depositAmount: bigint
  withdrawalAmount: bigint
  depositValueUsd: number
  withdrawalValueUsd: number
}

/** A row of a newest-first list, for the rows after it. */
export type PrivacyFlowEventCursor = Pick<
  PrivacyFlowEventRecord,
  'timestamp' | 'txHash' | 'logIndex' | 'configurationId'
>

export function toRecord(
  row: Selectable<PrivacyFlowEvent>,
): PrivacyFlowEventRecord {
  return {
    ...row,
    direction: row.direction as PrivacyFlowDirection,
    timestamp: UnixTime.fromDate(row.timestamp),
    amount: BigInt(row.amount),
  }
}

export function toRow(
  record: PrivacyFlowEventRecord,
): Insertable<PrivacyFlowEvent> {
  return {
    ...record,
    timestamp: UnixTime.toDate(record.timestamp),
    amount: record.amount.toString(),
  }
}

export class PrivacyFlowEventRepository extends BaseRepository {
  async upsertMany(records: PrivacyFlowEventRecord[]): Promise<number> {
    if (records.length === 0) return 0

    const rows = records.map(toRow)
    await this.batch(rows, 2_000, async (batch) => {
      await this.db
        .insertInto('PrivacyFlowEvent')
        .values(batch)
        .onConflict((oc) =>
          oc
            .columns(['configurationId', 'txHash', 'logIndex'])
            .doUpdateSet((eb) => ({
              projectId: eb.ref('excluded.projectId'),
              bucketId: eb.ref('excluded.bucketId'),
              chain: eb.ref('excluded.chain'),
              direction: eb.ref('excluded.direction'),
              timestamp: eb.ref('excluded.timestamp'),
              blockNumber: eb.ref('excluded.blockNumber'),
              count: eb.ref('excluded.count'),
              amount: eb.ref('excluded.amount'),
              priceId: eb.ref('excluded.priceId'),
              valueUsd: eb.ref('excluded.valueUsd'),
            })),
        )
        .execute()
    })

    return rows.length
  }

  /**
   * Sums the flows of each bucket per period, aligned to UTC: days start at
   * midnight and six-hour periods at 00:00, 06:00, 12:00 and 18:00.
   */
  async getBucketedByProjectIds(
    projectIds: string[],
    fromInclusive: UnixTime | null,
    toExclusive: UnixTime,
    resolution: UnixTimePeriod,
  ): Promise<PrivacyFlowBucketRecord[]> {
    if (projectIds.length === 0) return []

    // A literal, not a parameter: GROUP BY has to repeat the expression and
    // Postgres does not take two parameters as the same value.
    const interval = sql.lit(`${UnixTime.periodToSeconds(resolution)} seconds`)
    const period = sql<Date>`date_bin(${interval}::interval, "timestamp", '1970-01-01'::timestamp)`
    let query = this.db
      .selectFrom('PrivacyFlowEvent')
      .select((eb) => [
        'projectId',
        'bucketId',
        period.as('timestamp'),
        eb.fn
          .sum('count')
          .filterWhere('direction', '=', 'deposit')
          .as('depositCount'),
        eb.fn
          .sum('count')
          .filterWhere('direction', '=', 'withdrawal')
          .as('withdrawalCount'),
        eb.fn
          .coalesce(
            eb.fn.sum('amount').filterWhere('direction', '=', 'deposit'),
            sql<string>`'0'`,
          )
          .as('depositAmount'),
        eb.fn
          .coalesce(
            eb.fn.sum('amount').filterWhere('direction', '=', 'withdrawal'),
            sql<string>`'0'`,
          )
          .as('withdrawalAmount'),
        eb.fn
          .sum(eb.cast<number>('valueUsd', 'double precision'))
          .filterWhere('direction', '=', 'deposit')
          .as('depositValueUsd'),
        eb.fn
          .sum(eb.cast<number>('valueUsd', 'double precision'))
          .filterWhere('direction', '=', 'withdrawal')
          .as('withdrawalValueUsd'),
      ])
      .where('projectId', 'in', projectIds)

    if (fromInclusive !== null) {
      query = query.where('timestamp', '>=', UnixTime.toDate(fromInclusive))
    }

    query = query
      .where('timestamp', '<', UnixTime.toDate(toExclusive))
      .groupBy(['projectId', 'bucketId', period])
      .orderBy('timestamp', 'asc')

    const rows = await query.execute()

    return rows.map((row) => ({
      projectId: row.projectId,
      bucketId: row.bucketId,
      timestamp: UnixTime.fromDate(row.timestamp),
      depositCount: Number(row.depositCount ?? 0),
      withdrawalCount: Number(row.withdrawalCount ?? 0),
      depositAmount: BigInt(row.depositAmount),
      withdrawalAmount: BigInt(row.withdrawalAmount),
      depositValueUsd: Number(row.depositValueUsd ?? 0),
      withdrawalValueUsd: Number(row.withdrawalValueUsd ?? 0),
    }))
  }

  /**
   * Sums the flows of all the projects together per period, aligned like in
   * `getBucketedByProjectIds`. The rows come in no particular order.
   */
  async getSummedByProjectIds(
    projectIds: string[],
    fromInclusive: UnixTime | null,
    toExclusive: UnixTime,
    resolution: UnixTimePeriod,
    /** Only the flows of these buckets. All when left out. */
    bucketIds?: string[],
  ): Promise<PrivacyFlowPeriodRecord[]> {
    if (projectIds.length === 0 || bucketIds?.length === 0) return []

    const interval = sql.lit(`${UnixTime.periodToSeconds(resolution)} seconds`)
    const period = sql<Date>`date_bin(${interval}::interval, "timestamp", '1970-01-01'::timestamp)`
    let events = this.db
      .selectFrom('PrivacyFlowEvent')
      .select([period.as('period'), 'direction', 'count', 'valueUsd'])
      .where('projectId', 'in', projectIds)
      .where('timestamp', '<', UnixTime.toDate(toExclusive))

    if (fromInclusive !== null) {
      events = events.where('timestamp', '>=', UnixTime.toDate(fromInclusive))
    }
    if (bucketIds) {
      events = events.where('bucketId', 'in', bucketIds)
    }

    // OFFSET 0 keeps Postgres from merging this subquery into the outer one.
    // Merged, it can expect a group per event rather than per period, and then
    // sees no gain in reading the events in parallel. The 0 is quoted because a
    // number needs a cast to bigint, which rules the parallel read out.
    const rows = await this.db
      .selectFrom(events.offset(sql<number>`'0'`).as('events'))
      .select((eb) => [
        'period',
        eb.fn
          .sum('count')
          .filterWhere('direction', '=', 'deposit')
          .as('depositCount'),
        eb.fn
          .sum('count')
          .filterWhere('direction', '=', 'withdrawal')
          .as('withdrawalCount'),
        eb.fn
          .sum(eb.cast<number>('valueUsd', 'double precision'))
          .filterWhere('direction', '=', 'deposit')
          .as('depositValueUsd'),
        eb.fn
          .sum(eb.cast<number>('valueUsd', 'double precision'))
          .filterWhere('direction', '=', 'withdrawal')
          .as('withdrawalValueUsd'),
      ])
      .groupBy('period')
      .execute()

    return rows.map((row) => ({
      timestamp: UnixTime.fromDate(row.period),
      depositCount: Number(row.depositCount ?? 0),
      withdrawalCount: Number(row.withdrawalCount ?? 0),
      depositValueUsd: Number(row.depositValueUsd ?? 0),
      withdrawalValueUsd: Number(row.withdrawalValueUsd ?? 0),
    }))
  }

  /** Every single flow of the projects in a time range, newest first. */
  async getByTimeRange(
    projectIds: string[],
    from: UnixTime,
    toExclusive: UnixTime,
  ): Promise<PrivacyFlowEventRecord[]> {
    if (projectIds.length === 0) return []

    const rows = await this.db
      .selectFrom('PrivacyFlowEvent')
      .selectAll()
      .where('projectId', 'in', projectIds)
      .where('timestamp', '>=', UnixTime.toDate(from))
      .where('timestamp', '<', UnixTime.toDate(toExclusive))
      .orderBy('timestamp', 'desc')
      .orderBy('txHash', 'desc')
      .orderBy('logIndex', 'desc')
      .orderBy('configurationId', 'desc')
      .execute()

    return rows.map(toRecord)
  }

  /**
   * A page of single flows, newest first. Reads each project's own newest rows
   * and merges them, as the index on a project's timestamps does not give the
   * order across projects.
   */
  async getPage(options: {
    projectIds: string[]
    direction?: PrivacyFlowDirection
    toExclusive: UnixTime
    /** The last row of the previous page. */
    cursor?: PrivacyFlowEventCursor
    limit: number
  }): Promise<PrivacyFlowEventRecord[]> {
    const { projectIds, direction, toExclusive, cursor, limit } = options
    if (projectIds.length === 0) return []

    const rows = await this.db
      .selectFrom((eb) =>
        eb
          .fn<{ projectId: string }>('unnest', [
            eb.cast(eb.val(projectIds), sql`text[]`),
          ])
          .as('projectId'),
      )
      .innerJoinLateral(
        (eb) => {
          let query = eb
            .selectFrom('PrivacyFlowEvent')
            .selectAll()
            .whereRef('PrivacyFlowEvent.projectId', '=', 'projectId.projectId')
            .where('timestamp', '<', UnixTime.toDate(toExclusive))
          if (direction) query = query.where('direction', '=', direction)
          if (cursor) {
            query = query.where((eb) =>
              eb(
                eb.refTuple(
                  'timestamp',
                  'txHash',
                  'logIndex',
                  'configurationId',
                ),
                '<',
                eb.tuple(
                  UnixTime.toDate(cursor.timestamp),
                  cursor.txHash,
                  cursor.logIndex,
                  cursor.configurationId,
                ),
              ),
            )
          }
          return query
            .orderBy('timestamp', 'desc')
            .orderBy('txHash', 'desc')
            .orderBy('logIndex', 'desc')
            .orderBy('configurationId', 'desc')
            .limit(limit)
            .as('flow')
        },
        (join) => join.onTrue(),
      )
      .selectAll('flow')
      .orderBy('flow.timestamp', 'desc')
      .orderBy('flow.txHash', 'desc')
      .orderBy('flow.logIndex', 'desc')
      .orderBy('flow.configurationId', 'desc')
      .limit(limit)
      .execute()

    return rows.map(toRecord)
  }

  /**
   * Skips zero-amount deposits, which the anonymity set extractor drops too,
   * so this count and the deposits in PrivacyAnonymitySetEvent match.
   */
  async getNonZeroDepositCount(
    projectId: string,
    bucketIds: string[],
    fromInclusive: UnixTime,
    toExclusive: UnixTime,
  ): Promise<number> {
    if (bucketIds.length === 0) return 0

    const row = await this.db
      .selectFrom('PrivacyFlowEvent')
      .select((eb) => eb.fn.sum('count').as('depositCount'))
      .where('projectId', '=', projectId)
      .where('bucketId', 'in', bucketIds)
      .where('direction', '=', 'deposit')
      .where('amount', '>', '0')
      .where('timestamp', '>=', UnixTime.toDate(fromInclusive))
      .where('timestamp', '<', UnixTime.toDate(toExclusive))
      .executeTakeFirstOrThrow()

    return Number(row.depositCount ?? 0)
  }

  async deleteByConfigInBlockRange(
    configurationId: string,
    fromInclusive: number,
    toInclusive: number,
  ): Promise<number> {
    const result = await this.db
      .deleteFrom('PrivacyFlowEvent')
      .where('configurationId', '=', configurationId)
      .where('blockNumber', '>=', fromInclusive)
      .where('blockNumber', '<=', toInclusive)
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteByConfigInTimeRange(
    configurationId: string,
    fromInclusive: UnixTime,
    toInclusive: UnixTime,
  ): Promise<number> {
    const result = await this.db
      .deleteFrom('PrivacyFlowEvent')
      .where('configurationId', '=', configurationId)
      .where('timestamp', '>=', UnixTime.toDate(fromInclusive))
      .where('timestamp', '<=', UnixTime.toDate(toInclusive))
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteByConfigIds(ids: string[]): Promise<number> {
    if (ids.length === 0) return 0
    const result = await this.db
      .deleteFrom('PrivacyFlowEvent')
      .where('configurationId', 'in', ids)
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async getBucketTotalsByProjectIds(
    projectIds: string[],
  ): Promise<PrivacyFlowBucketTotalRecord[]> {
    if (projectIds.length === 0) return []

    const rows = await this.db
      .selectFrom('PrivacyFlowEvent')
      .select((eb) => [
        'projectId',
        'bucketId',
        eb.fn
          .sum('count')
          .filterWhere('direction', '=', 'deposit')
          .as('depositCount'),
        eb.fn
          .sum('count')
          .filterWhere('direction', '=', 'withdrawal')
          .as('withdrawalCount'),
        eb.fn
          .coalesce(
            eb.fn.sum('amount').filterWhere('direction', '=', 'deposit'),
            sql<string>`'0'`,
          )
          .as('depositAmount'),
        eb.fn
          .coalesce(
            eb.fn.sum('amount').filterWhere('direction', '=', 'withdrawal'),
            sql<string>`0`,
          )
          .as('withdrawalAmount'),
        eb.fn
          .sum(eb.cast<number>('valueUsd', 'double precision'))
          .filterWhere('direction', '=', 'deposit')
          .as('depositValueUsd'),
        eb.fn
          .sum(eb.cast<number>('valueUsd', 'double precision'))
          .filterWhere('direction', '=', 'withdrawal')
          .as('withdrawalValueUsd'),
      ])
      .where('projectId', 'in', projectIds)
      .groupBy(['projectId', 'bucketId'])
      .execute()

    return rows.map((row) => ({
      projectId: row.projectId,
      bucketId: row.bucketId,
      depositCount: Number(row.depositCount ?? 0),
      withdrawalCount: Number(row.withdrawalCount ?? 0),
      depositAmount: BigInt(row.depositAmount),
      withdrawalAmount: BigInt(row.withdrawalAmount),
      depositValueUsd: Number(row.depositValueUsd ?? 0),
      withdrawalValueUsd: Number(row.withdrawalValueUsd ?? 0),
    }))
  }

  /**
   * When the project's deposits were made, oldest first, with the deposits
   * counted per timestamp.
   */
  async getDepositCountsByTimestamp(
    projectId: string,
  ): Promise<{ timestamp: UnixTime; count: number }[]> {
    const rows = await this.db
      .selectFrom('PrivacyFlowEvent')
      .select((eb) => ['timestamp', eb.fn.sum('count').as('count')])
      .where('projectId', '=', projectId)
      .where('direction', '=', 'deposit')
      .groupBy('timestamp')
      .orderBy('timestamp', 'asc')
      .execute()

    return rows.map((row) => ({
      timestamp: UnixTime.fromDate(row.timestamp),
      count: Number(row.count ?? 0),
    }))
  }

  async getLatestTimestampByProjectIds(
    projectIds: string[],
  ): Promise<UnixTime | undefined> {
    if (projectIds.length === 0) return undefined

    const row = await this.db
      .selectFrom('PrivacyFlowEvent')
      .select(this.db.fn.max('timestamp').as('maxTimestamp'))
      .where('projectId', 'in', projectIds)
      .executeTakeFirst()

    return row?.maxTimestamp ? UnixTime.fromDate(row.maxTimestamp) : undefined
  }

  async getFirstTimestampByProjectIds(
    projectIds: string[],
  ): Promise<UnixTime | undefined> {
    if (projectIds.length === 0) return undefined

    const row = await this.db
      .selectFrom((eb) =>
        eb
          .fn<{ projectId: string }>('unnest', [
            eb.cast(eb.val(projectIds), sql`text[]`),
          ])
          .as('projectId'),
      )
      .innerJoinLateral(
        (eb) =>
          eb
            .selectFrom('PrivacyFlowEvent')
            .select('PrivacyFlowEvent.timestamp')
            .whereRef('PrivacyFlowEvent.projectId', '=', 'projectId.projectId')
            .orderBy('PrivacyFlowEvent.timestamp')
            .limit(1)
            .as('first'),
        (join) => join.onTrue(),
      )
      .select((eb) => eb.fn.min('first.timestamp').as('timestamp'))
      .executeTakeFirst()

    return row?.timestamp ? UnixTime.fromDate(row.timestamp) : undefined
  }

  async getAll(): Promise<PrivacyFlowEventRecord[]> {
    const rows = await this.db
      .selectFrom('PrivacyFlowEvent')
      .selectAll()
      .execute()
    return rows.map(toRecord)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db
      .deleteFrom('PrivacyFlowEvent')
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
