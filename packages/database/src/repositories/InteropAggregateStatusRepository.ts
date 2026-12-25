import { UnixTime } from '@l2beat/shared-pure'
import { type Insertable, type Selectable, sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { InteropAggregateStatus } from '../kysely/generated/types'

export type InteropAggregateStatusValue = 'promoted' | 'blocked'

export interface InteropAggregateStatusRecord {
  /** Identifies the aggregate snapshot (the aggregation `to` timestamp). */
  timestamp: UnixTime
  status: InteropAggregateStatusValue
  /** 'auto' for engine verdicts, operator email for manual flips. */
  promotedBy: string | undefined
  /** Decision payload (RuleViolation[]) when blocked; opaque to the DB layer. */
  reasons: unknown | undefined
  checkedAt: UnixTime
  updatedAt: UnixTime
}

export function toRecord(
  row: Selectable<InteropAggregateStatus>,
): InteropAggregateStatusRecord {
  return {
    timestamp: UnixTime.fromDate(row.timestamp),
    status: row.status as InteropAggregateStatusValue,
    promotedBy: row.promotedBy ?? undefined,
    reasons: row.reasons != null ? JSON.parse(row.reasons) : undefined,
    checkedAt: UnixTime.fromDate(row.checkedAt),
    updatedAt: UnixTime.fromDate(row.updatedAt),
  }
}

export function toRow(
  record: InteropAggregateStatusRecord,
): Insertable<InteropAggregateStatus> {
  return {
    timestamp: UnixTime.toDate(record.timestamp),
    status: record.status,
    promotedBy: record.promotedBy ?? null,
    // stored as JSON text (the column is `String`); parsed back in `toRecord`
    reasons:
      record.reasons === undefined ? null : JSON.stringify(record.reasons),
    checkedAt: UnixTime.toDate(record.checkedAt),
    updatedAt: UnixTime.toDate(record.updatedAt),
  }
}

export class InteropAggregateStatusRepository extends BaseRepository {
  /**
   * Engine write. Sticky: inserts a new row, or updates an existing one ONLY when
   * its `promotedBy` is still `'auto'`. A human verdict (non-`auto`) is never
   * downgraded by the engine.
   *
   * Returns whether the write actually applied: `false` means a manual (non-`auto`)
   * verdict was preserved and this call was a no-op. Callers use this to avoid acting
   * (e.g. alerting) on a verdict the engine did not get to write.
   */
  async upsertAuto(record: {
    timestamp: UnixTime
    status: InteropAggregateStatusValue
    reasons?: unknown
  }): Promise<boolean> {
    const now = UnixTime.now()
    const row = toRow({
      timestamp: record.timestamp,
      status: record.status,
      promotedBy: 'auto',
      reasons: record.reasons,
      checkedAt: now,
      updatedAt: now,
    })
    const result = await this.db
      .insertInto('InteropAggregateStatus')
      .values(row)
      .onConflict((oc) =>
        oc
          .column('timestamp')
          .doUpdateSet({
            status: row.status,
            promotedBy: row.promotedBy,
            reasons: row.reasons,
            checkedAt: row.checkedAt,
            updatedAt: row.updatedAt,
          })
          // existing row only (table-qualified to disambiguate from `excluded`) —
          // never overwrite a manual (non-`auto`) verdict
          .where('InteropAggregateStatus.promotedBy', '=', 'auto'),
      )
      .executeTakeFirst()
    // pg counts a conflict-WHERE-skipped row as 0 inserted/updated → write was a no-op.
    return (result?.numInsertedOrUpdatedRows ?? 0n) > 0n
  }

  /** Manual (operator) write — unconditional; takes precedence over the engine. */
  async upsert(record: {
    timestamp: UnixTime
    status: InteropAggregateStatusValue
    promotedBy: string
    reasons?: unknown
  }): Promise<void> {
    const now = UnixTime.now()
    const row = toRow({
      timestamp: record.timestamp,
      status: record.status,
      promotedBy: record.promotedBy,
      reasons: record.reasons,
      checkedAt: now,
      updatedAt: now,
    })
    await this.db
      .insertInto('InteropAggregateStatus')
      .values(row)
      .onConflict((oc) =>
        oc.column('timestamp').doUpdateSet({
          status: row.status,
          promotedBy: row.promotedBy,
          reasons: row.reasons,
          checkedAt: row.checkedAt,
          updatedAt: row.updatedAt,
        }),
      )
      .execute()
  }

  async promoteIfBlocked(
    timestamp: UnixTime,
    promotedBy: string,
  ): Promise<boolean> {
    const result = await this.db
      .updateTable('InteropAggregateStatus')
      .set({
        status: 'promoted',
        promotedBy,
        updatedAt: UnixTime.toDate(UnixTime.now()),
      })
      .where('timestamp', '=', UnixTime.toDate(timestamp))
      .where('status', '=', 'blocked')
      .executeTakeFirst()
    return (result?.numUpdatedRows ?? 0n) > 0n
  }

  async getLatestPromotedTimestamp(): Promise<UnixTime | undefined> {
    const result = await this.db
      .selectFrom('InteropAggregateStatus')
      .select((eb) => eb.fn.max('timestamp').as('max_timestamp'))
      .where('status', '=', 'promoted')
      .executeTakeFirst()
    return result?.max_timestamp
      ? UnixTime.fromDate(result.max_timestamp)
      : undefined
  }

  async getLatestPromotedTimestampAtOrBefore(
    timestamp: UnixTime,
  ): Promise<UnixTime | undefined> {
    const result = await this.db
      .selectFrom('InteropAggregateStatus')
      .select((eb) => eb.fn.max('timestamp').as('max_timestamp'))
      .where('status', '=', 'promoted')
      .where('timestamp', '<=', UnixTime.toDate(timestamp))
      .executeTakeFirst()
    return result?.max_timestamp
      ? UnixTime.fromDate(result.max_timestamp)
      : undefined
  }

  async getEarliestPromotedTimestampForDay(
    timestamp: UnixTime,
  ): Promise<UnixTime | undefined> {
    const result = await this.db
      .selectFrom('InteropAggregateStatus')
      .select((eb) => eb.fn.min('timestamp').as('min_timestamp'))
      .where('status', '=', 'promoted')
      .where(
        sql`date_trunc('day', timestamp)`,
        '=',
        sql`date_trunc('day', ${UnixTime.toDate(timestamp)}::timestamp)`,
      )
      .executeTakeFirst()
    return result?.min_timestamp
      ? UnixTime.fromDate(result.min_timestamp)
      : undefined
  }

  /**
   * Promoted snapshots taken at midnight UTC, from `from` on. Each covers the
   * 24 hours before it, so they tile the range without overlap, and daily
   * retention keeps them as the first snapshot of their day.
   */
  async getPromotedMidnightTimestampsSince(
    from: UnixTime,
  ): Promise<UnixTime[]> {
    const rows = await this.db
      .selectFrom('InteropAggregateStatus')
      .select('timestamp')
      .where('status', '=', 'promoted')
      .where('timestamp', '>=', UnixTime.toDate(from))
      .where(sql<boolean>`timestamp = date_trunc('day', timestamp)`)
      .orderBy('timestamp')
      .execute()
    return rows.map((row) => UnixTime.fromDate(row.timestamp))
  }

  async getByTimestamp(
    timestamp: UnixTime,
  ): Promise<InteropAggregateStatusRecord | undefined> {
    const row = await this.db
      .selectFrom('InteropAggregateStatus')
      .selectAll()
      .where('timestamp', '=', UnixTime.toDate(timestamp))
      .executeTakeFirst()
    return row ? toRecord(row) : undefined
  }

  /**
   * Changes whenever a snapshot's lane and token rows are written again, even
   * under the same timestamp. Undefined when the snapshot has no lanes.
   *
   * `updatedAt` can't tell: a re-run leaves a manual verdict as it is. Postgres
   * stamps every row with the transaction that wrote it (`xmin`), and a
   * snapshot is always replaced whole in one transaction, so one row of each
   * table is enough. Rows changed by hand one at a time can go unnoticed.
   */
  async getAggregatesVersion(timestamp: UnixTime): Promise<string | undefined> {
    const at = UnixTime.toDate(timestamp)
    const writtenBy = sql<string>`xmin::text`.as('writtenBy')
    const result = await this.db
      .selectNoFrom((eb) => [
        eb
          .selectFrom('AggregatedInteropTransfer')
          .select(writtenBy)
          .where('timestamp', '=', at)
          .limit(1)
          .as('transfers'),
        eb
          .selectFrom('AggregatedInteropToken')
          .select(writtenBy)
          .where('timestamp', '=', at)
          .limit(1)
          .as('tokens'),
      ])
      .executeTakeFirst()
    return result?.transfers
      ? `${result.transfers}-${result.tokens ?? 'none'}`
      : undefined
  }

  async getRecent(limit: number): Promise<InteropAggregateStatusRecord[]> {
    const rows = await this.db
      .selectFrom('InteropAggregateStatus')
      .selectAll()
      .orderBy('timestamp', 'desc')
      .limit(limit)
      .execute()
    return rows.map(toRecord)
  }

  /** Drops status rows whose snapshot no longer exists (kept in lockstep with retention). */
  async deleteOrphaned(): Promise<number> {
    const result = await this.db
      .deleteFrom('InteropAggregateStatus')
      .where('timestamp', 'not in', (eb) =>
        eb.selectFrom('AggregatedInteropTransfer').select('timestamp'),
      )
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db
      .deleteFrom('InteropAggregateStatus')
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
