import { UnixTime } from '@l2beat/shared-pure'
import type { Insertable, Selectable } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { CurveVerifyingTxsDaily } from '../kysely/generated/types'

/** Ethereum transactions in one UTC day, see the CurveVerifyingTxsDaily schema. `timestamp` is the start of the day. */
export type CurveVerifyingTxsDailyRecord =
  | {
      timestamp: UnixTime
      status: 'complete'
      transactions: number
      curveVerifyingTransactions: number
      firstBlock: number
      lastBlock: number
    }
  /** Dune never had the whole day */
  | { timestamp: UnixTime; status: 'missing' }

function toRecord(
  row: Selectable<CurveVerifyingTxsDaily>,
): CurveVerifyingTxsDailyRecord {
  const timestamp = UnixTime.fromDate(row.timestamp)
  if (row.status === 'missing') return { timestamp, status: 'missing' }
  // Read as missing, a status this code doesn't know would pass for a day Dune never had
  if (row.status !== 'complete') {
    throw new Error('Unknown curve verifying day status', {
      cause: { timestamp, status: row.status },
    })
  }
  const stat = (value: number | null) => {
    if (value === null) {
      throw new Error('Complete curve verifying day lacks a figure', {
        cause: { timestamp },
      })
    }
    return value
  }
  return {
    timestamp,
    status: 'complete',
    transactions: stat(row.transactions),
    curveVerifyingTransactions: stat(row.curveVerifyingTransactions),
    firstBlock: stat(row.firstBlock),
    lastBlock: stat(row.lastBlock),
  }
}

function toRow(
  record: CurveVerifyingTxsDailyRecord,
): Insertable<CurveVerifyingTxsDaily> {
  const stats = record.status === 'complete' ? record : undefined
  return {
    timestamp: UnixTime.toDate(record.timestamp),
    status: record.status,
    transactions: stats?.transactions ?? null,
    curveVerifyingTransactions: stats?.curveVerifyingTransactions ?? null,
    firstBlock: stats?.firstBlock ?? null,
    lastBlock: stats?.lastBlock ?? null,
  }
}

export class CurveVerifyingTxsDailyRepository extends BaseRepository {
  async upsert(record: CurveVerifyingTxsDailyRecord): Promise<void> {
    const row = toRow(record)
    const { timestamp: _, ...update } = row
    await this.db
      .insertInto('CurveVerifyingTxsDaily')
      .values(row)
      .onConflict((cb) => cb.column('timestamp').doUpdateSet(update))
      .execute()
  }

  /** Oldest first. */
  async getInRange(
    fromInclusive: UnixTime,
    toInclusive: UnixTime,
  ): Promise<CurveVerifyingTxsDailyRecord[]> {
    const rows = await this.db
      .selectFrom('CurveVerifyingTxsDaily')
      .selectAll()
      .where('timestamp', '>=', UnixTime.toDate(fromInclusive))
      .where('timestamp', '<=', UnixTime.toDate(toInclusive))
      .orderBy('timestamp', 'asc')
      .execute()
    return rows.map(toRecord)
  }

  /** Removes the days after `from`, for an indexer invalidating its height. */
  async deleteAfter(from: UnixTime): Promise<number> {
    const result = await this.db
      .deleteFrom('CurveVerifyingTxsDaily')
      .where('timestamp', '>', UnixTime.toDate(from))
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db
      .deleteFrom('CurveVerifyingTxsDaily')
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
