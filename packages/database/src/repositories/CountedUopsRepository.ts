import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { type Insertable, type Selectable, sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { CountedUops } from '../kysely/generated/types'

export interface CountedUopsRecord {
  projectId: ProjectId
  /** The start of the UTC day */
  timestamp: UnixTime
  count: number
}

function toRecord(row: Selectable<CountedUops>): CountedUopsRecord {
  return {
    projectId: ProjectId(row.projectId),
    timestamp: UnixTime.fromDate(row.timestamp),
    count: row.count,
  }
}

function toRow(record: CountedUopsRecord): Insertable<CountedUops> {
  return {
    ...record,
    projectId: record.projectId.toString(),
    timestamp: UnixTime.toDate(record.timestamp),
  }
}

export class CountedUopsRepository extends BaseRepository {
  /**
   * Adds each count to the one stored for the day, as blocks come in batches.
   * Takes one record per project and day
   */
  async addMany(records: CountedUopsRecord[]): Promise<number> {
    if (records.length === 0) return 0

    const rows = records.map(toRow)
    await this.batch(rows, 5_000, async (batch) => {
      await this.db
        .insertInto('CountedUops')
        .values(batch)
        .onConflict((cb) =>
          cb.columns(['projectId', 'timestamp']).doUpdateSet({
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

  /** With the project's Activity days, which are counted again */
  async deleteByProjectFrom(
    projectId: ProjectId,
    fromInclusive: UnixTime,
  ): Promise<number> {
    const result = await this.db
      .deleteFrom('CountedUops')
      .where('projectId', '=', projectId.toString())
      .where('timestamp', '>=', UnixTime.toDate(fromInclusive))
      .executeTakeFirst()
    return Number(result.numDeletedRows)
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
