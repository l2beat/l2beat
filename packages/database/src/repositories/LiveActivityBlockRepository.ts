import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { type Insertable, type Selectable, sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { LiveActivityBlock } from '../kysely/generated/types'
import type { BlockUnreadUops } from './UnreadUopsRepository'

export interface LiveActivityBlockRecord {
  projectId: ProjectId
  number: number
  hash: string
  parentHash: string
  timestamp: UnixTime
  count: number
  uopsCount: number | null
  gasUsed: number
  /**
   * The calls counted as one only because the counter does not read them,
   * one entry per gap. Undefined when the block was not searched for them,
   * and never returned by getNewest
   */
  unreadUops?: BlockUnreadUops[]
}

/**
 * How long a project's blocks are kept. Activity sums an hour an hour after it
 * ends, so it reads blocks up to two hours old. The rest leaves it time to
 * catch up before it fetches them itself
 */
export const LIVE_BUFFER_SECONDS = 4 * UnixTime.HOUR

/** A project's blocks of one bucket of seconds, summed */
export interface LiveActivityBucketRecord {
  /** Of the bucket's first second */
  timestamp: UnixTime
  blocks: number
  count: number
  /** The transaction count of blocks with no user operations counted */
  uopsCount: number
  gasUsed: number
}

export interface LiveActivityHourRecord {
  timestamp: UnixTime
  count: number
  /** User operations, or transactions for blocks without them counted */
  uopsCount: number
  lastTimestamp: UnixTime
}

const COLUMNS = [
  'projectId',
  'number',
  'hash',
  'parentHash',
  'timestamp',
  'count',
  'uopsCount',
  'gasUsed',
] as const

function toRecord(
  row: Pick<Selectable<LiveActivityBlock>, (typeof COLUMNS)[number]> & {
    unreadUops?: unknown
  },
): LiveActivityBlockRecord {
  const { unreadUops, ...block } = row
  return {
    ...block,
    projectId: ProjectId(row.projectId),
    timestamp: UnixTime.fromDate(row.timestamp),
    gasUsed: Number(row.gasUsed),
    ...(unreadUops != null && { unreadUops: unreadUops as BlockUnreadUops[] }),
  }
}

function toRow(record: LiveActivityBlockRecord): Insertable<LiveActivityBlock> {
  return {
    ...record,
    projectId: record.projectId.toString(),
    timestamp: UnixTime.toDate(record.timestamp),
    gasUsed: record.gasUsed.toString(),
    unreadUops: record.unreadUops ? JSON.stringify(record.unreadUops) : null,
  }
}

export class LiveActivityBlockRepository extends BaseRepository {
  async upsertMany(records: LiveActivityBlockRecord[]): Promise<number> {
    if (records.length === 0) return 0

    await this.batch(records.map(toRow), 5_000, async (batch) => {
      await this.db
        .insertInto('LiveActivityBlock')
        .values(batch)
        .onConflict((cb) =>
          cb.columns(['projectId', 'number']).doUpdateSet((eb) => ({
            hash: eb.ref('excluded.hash'),
            parentHash: eb.ref('excluded.parentHash'),
            timestamp: eb.ref('excluded.timestamp'),
            count: eb.ref('excluded.count'),
            uopsCount: eb.ref('excluded.uopsCount'),
            gasUsed: eb.ref('excluded.gasUsed'),
            unreadUops: eb.ref('excluded.unreadUops'),
          })),
        )
        .execute()
    })
    return records.length
  }

  /** The project's newest blocks, oldest first, without their unread calls */
  async getNewest(
    projectId: ProjectId,
    limit: number,
  ): Promise<LiveActivityBlockRecord[]> {
    const rows = await this.db
      .selectFrom('LiveActivityBlock')
      .select(COLUMNS)
      .where('projectId', '=', projectId.toString())
      .orderBy('number', 'desc')
      .limit(limit)
      .execute()
    return rows.map(toRecord).reverse()
  }

  async getOldestTimestamp(
    projectId: ProjectId,
  ): Promise<UnixTime | undefined> {
    const row = await this.db
      .selectFrom('LiveActivityBlock')
      .select('timestamp')
      .where('projectId', '=', projectId.toString())
      .orderBy('number', 'asc')
      .limit(1)
      .executeTakeFirst()
    return row && UnixTime.fromDate(row.timestamp)
  }

  /** Both ends included, oldest first */
  async getByProjectNumberRange(
    projectId: ProjectId,
    from: number,
    to: number,
  ): Promise<LiveActivityBlockRecord[]> {
    const rows = await this.db
      .selectFrom('LiveActivityBlock')
      .selectAll()
      .where('projectId', '=', projectId.toString())
      .where('number', '>=', from)
      .where('number', '<=', to)
      .orderBy('number')
      .execute()
    return rows.map(toRecord)
  }

  /** Ten-second intervals across projects, including only completed seconds. */
  async getRecentBuckets(from: UnixTime, to: UnixTime) {
    const { rows } = await sql<{
      projectId: string
      bucket: number
      count: number
      uops: number
      gas: number
    }>`
      SELECT "projectId",
        floor((extract(epoch from "timestamp") - ${from}::bigint) / 10)::int AS bucket,
        sum("count")::float8 AS count,
        sum(coalesce("uopsCount", "count"))::float8 AS uops,
        sum("gasUsed")::float8 AS gas
      FROM "LiveActivityBlock"
      WHERE "timestamp" >= ${UnixTime.toDate(from)}
        AND "timestamp" < ${UnixTime.toDate(to)}
      GROUP BY 1, 2
    `.execute(this.db)
    return rows
  }

  /**
   * The project's blocks from `from` to `to`, both included, summed in
   * buckets of `seconds` counted from the epoch, oldest first. Buckets with
   * no block are left out
   */
  async getProjectBuckets(
    projectId: ProjectId,
    from: UnixTime,
    to: UnixTime,
    seconds: number,
  ): Promise<LiveActivityBucketRecord[]> {
    const { rows } = await sql<{
      timestamp: string
      blocks: string
      count: string
      uopsCount: string
      gasUsed: string
    }>`
      SELECT
        floor(date_part('epoch', "timestamp") / ${seconds}) * ${seconds} AS "timestamp",
        count(*) AS "blocks",
        sum("count") AS "count",
        sum(coalesce("uopsCount", "count")) AS "uopsCount",
        sum("gasUsed") AS "gasUsed"
      FROM "LiveActivityBlock"
      WHERE "projectId" = ${projectId.toString()}
        AND "timestamp" >= ${UnixTime.toDate(from)}
        AND "timestamp" <= ${UnixTime.toDate(to)}
      GROUP BY 1
      ORDER BY 1
    `.execute(this.db)
    return rows.map((row) => ({
      timestamp: UnixTime(Number(row.timestamp)),
      blocks: Number(row.blocks),
      count: Number(row.count),
      uopsCount: Number(row.uopsCount),
      gasUsed: Number(row.gasUsed),
    }))
  }

  /**
   * The project's blocks above the number, oldest hour first. None unless
   * they run on from it unbroken, as hours missing blocks would undercount
   */
  async getContiguousHoursAfter(
    projectId: ProjectId,
    number: number,
  ): Promise<LiveActivityHourRecord[]> {
    const { rows } = await sql<{
      timestamp: Date
      blocks: string
      count: string
      uopsCount: string
      firstNumber: number
      lastNumber: number
      lastTimestamp: Date
    }>`
      SELECT
        date_trunc('hour', "timestamp") AS "timestamp",
        count(*) AS "blocks",
        sum("count") AS "count",
        sum(coalesce("uopsCount", "count")) AS "uopsCount",
        min("number") AS "firstNumber",
        max("number") AS "lastNumber",
        max("timestamp") AS "lastTimestamp"
      FROM "LiveActivityBlock"
      WHERE "projectId" = ${projectId.toString()} AND "number" > ${number}
      GROUP BY 1
      ORDER BY 1
    `.execute(this.db)
    const blocks = rows.reduce((sum, row) => sum + Number(row.blocks), 0)
    if (
      rows[0]?.firstNumber !== number + 1 ||
      blocks !== (rows.at(-1)?.lastNumber ?? number) - number
    ) {
      return []
    }
    return rows.map((row) => ({
      timestamp: UnixTime.fromDate(row.timestamp),
      count: Number(row.count),
      uopsCount: Number(row.uopsCount),
      lastTimestamp: UnixTime.fromDate(row.lastTimestamp),
    }))
  }

  async deleteByProjectAfter(
    projectId: ProjectId,
    number: number,
  ): Promise<number> {
    const result = await this.db
      .deleteFrom('LiveActivityBlock')
      .where('projectId', '=', projectId.toString())
      .where('number', '>', number)
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteByProject(projectId: ProjectId): Promise<number> {
    const result = await this.db
      .deleteFrom('LiveActivityBlock')
      .where('projectId', '=', projectId.toString())
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteBefore(timestamp: UnixTime): Promise<number> {
    const result = await this.db
      .deleteFrom('LiveActivityBlock')
      .where('timestamp', '<', UnixTime.toDate(timestamp))
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db
      .deleteFrom('LiveActivityBlock')
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
