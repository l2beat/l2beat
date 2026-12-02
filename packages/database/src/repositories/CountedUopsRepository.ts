import { UnixTime } from '@l2beat/shared-pure'
import { type Insertable, type Selectable, sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { CountedUops } from '../kysely/generated/types'

export interface CountedUopsRecord {
  chain: string
  /** The start of the UTC day */
  timestamp: UnixTime
  count: number
}

function toRecord(row: Selectable<CountedUops>): CountedUopsRecord {
  return {
    chain: row.chain,
    timestamp: UnixTime.fromDate(row.timestamp),
    count: row.count,
  }
}

function toRow(record: CountedUopsRecord): Insertable<CountedUops> {
  return { ...record, timestamp: UnixTime.toDate(record.timestamp) }
}

export class CountedUopsRepository extends BaseRepository {
  /** Adds each count to the one stored for the day, as blocks come in batches */
  async addMany(records: CountedUopsRecord[]): Promise<number> {
    if (records.length === 0) return 0

    const rows = records.map(toRow)
    await this.batch(rows, 5_000, async (batch) => {
      await this.db
        .insertInto('CountedUops')
        .values(batch)
        .onConflict((cb) =>
          cb.columns(['chain', 'timestamp']).doUpdateSet({
            count: sql`"CountedUops"."count" + excluded."count"`,
          }),
        )
        .execute()
    })
    return records.length
  }

  async getInRange(
    fromInclusive: UnixTime,
    toExclusive: UnixTime,
  ): Promise<CountedUopsRecord[]> {
    const rows = await this.db
      .selectFrom('CountedUops')
      .selectAll()
      .where('timestamp', '>=', UnixTime.toDate(fromInclusive))
      .where('timestamp', '<', UnixTime.toDate(toExclusive))
      .orderBy('timestamp', 'asc')
      .execute()
    return rows.map(toRecord)
  }

  async deleteBefore(timestamp: UnixTime): Promise<number> {
    const result = await this.db
      .deleteFrom('CountedUops')
      .where('timestamp', '<', UnixTime.toDate(timestamp))
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db.deleteFrom('CountedUops').executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
