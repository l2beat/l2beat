import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { type Insertable, type Selectable, sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { HourlyActivity } from '../kysely/generated/types'
import { addToStored } from '../utils/addToStored'

export interface HourlyActivityRecord {
  projectId: ProjectId
  timestamp: UnixTime
  count: number
  uopsCount: number | null
}

function toRecord(row: Selectable<HourlyActivity>): HourlyActivityRecord {
  return {
    projectId: ProjectId(row.projectId),
    timestamp: UnixTime.fromDate(row.timestamp),
    count: row.count,
    uopsCount: row.uopsCount,
  }
}

function toRow(record: HourlyActivityRecord): Insertable<HourlyActivity> {
  return {
    projectId: record.projectId.toString(),
    timestamp: UnixTime.toDate(record.timestamp),
    count: record.count,
    uopsCount: record.uopsCount,
  }
}

export class HourlyActivityRepository extends BaseRepository {
  async lockRange(projectId: ProjectId, firstDay: UnixTime, lastDay: UnixTime) {
    const rows = await this.db
      .selectFrom('HourlyActivity')
      .selectAll()
      .where('projectId', '=', projectId)
      .where('timestamp', '>=', UnixTime.toDate(firstDay))
      .where('timestamp', '<', UnixTime.toDate(lastDay + UnixTime.DAY))
      .orderBy('timestamp')
      .forUpdate()
      .execute()
    return rows.map(toRecord)
  }

  async updateUopsCount(
    projectId: ProjectId,
    timestamp: UnixTime,
    uopsCount: number | null,
  ) {
    const result = await this.db
      .updateTable('HourlyActivity')
      .set({ uopsCount })
      .where('projectId', '=', projectId)
      .where('timestamp', '=', UnixTime.toDate(timestamp))
      .executeTakeFirst()
    return result.numUpdatedRows === 1n
  }

  /**
   * Adds each record to the hour stored before, as blocks of an hour can come
   * in more than one batch
   */
  async addMany(records: HourlyActivityRecord[]): Promise<number> {
    if (records.length === 0) return 0

    const rows = records.map(toRow)
    await this.batch(rows, 5_000, async (batch) => {
      await this.db
        .insertInto('HourlyActivity')
        .values(batch)
        .onConflict((cb) =>
          cb.columns(['projectId', 'timestamp']).doUpdateSet({
            count: sql`"HourlyActivity"."count" + excluded."count"`,
            uopsCount: addToStored('HourlyActivity', 'uopsCount'),
          }),
        )
        .execute()
    })
    return records.length
  }

  async getByProjectsAndTimeRange(
    projectIds: ProjectId[],
    [from, to]: [UnixTime, UnixTime],
  ): Promise<HourlyActivityRecord[]> {
    if (projectIds.length === 0) return []

    const rows = await this.db
      .selectFrom('HourlyActivity')
      .selectAll()
      .where(
        'projectId',
        'in',
        projectIds.map((p) => p.toString()),
      )
      .where('timestamp', '>=', UnixTime.toDate(from))
      .where('timestamp', '<=', UnixTime.toDate(to))
      .orderBy('timestamp', 'asc')
      .execute()
    return rows.map(toRecord)
  }

  /** Projects indexed per day have no hours */
  async getFirstTimestamp(projectId: ProjectId): Promise<UnixTime | undefined> {
    const result = await this.db
      .selectFrom('HourlyActivity')
      .select((eb) => eb.fn.min('timestamp').as('min_timestamp'))
      .where('projectId', '=', projectId.toString())
      .executeTakeFirst()
    return result?.min_timestamp
      ? UnixTime.fromDate(result.min_timestamp)
      : undefined
  }

  async deleteByProjectIdFrom(
    projectId: ProjectId,
    fromInclusive: UnixTime,
  ): Promise<number> {
    const result = await this.db
      .deleteFrom('HourlyActivity')
      .where('projectId', '=', projectId.toString())
      .where('timestamp', '>=', UnixTime.toDate(fromInclusive))
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteByProjectIdUntil(
    projectId: ProjectId,
    toExclusive: UnixTime,
  ): Promise<number> {
    const result = await this.db
      .deleteFrom('HourlyActivity')
      .where('projectId', '=', projectId.toString())
      .where('timestamp', '<', UnixTime.toDate(toExclusive))
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db.deleteFrom('HourlyActivity').executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
