import { UnixTime } from '@l2beat/shared-pure'
import { type Insertable, type Selectable, sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { UndecodedUops } from '../kysely/generated/types'

export interface UndecodedUopsRecord {
  chain: string
  /** The start of the day */
  timestamp: UnixTime
  selector: string
  count: number
  exampleTxHash: string
  exampleBlockNumber: number
  exampleAccount: string | null
  exampleCalldata: string | null
}

export interface UndecodedUopsFirstSeen {
  chain: string
  selector: string
  timestamp: UnixTime
}

function toRecord(row: Selectable<UndecodedUops>): UndecodedUopsRecord {
  return {
    chain: row.chain,
    timestamp: UnixTime.fromDate(row.timestamp),
    selector: row.selector,
    count: row.count,
    exampleTxHash: row.exampleTxHash,
    exampleBlockNumber: row.exampleBlockNumber,
    exampleAccount: row.exampleAccount,
    exampleCalldata: row.exampleCalldata,
  }
}

function toRow(record: UndecodedUopsRecord): Insertable<UndecodedUops> {
  return {
    chain: record.chain,
    timestamp: UnixTime.toDate(record.timestamp),
    selector: record.selector,
    count: record.count,
    exampleTxHash: record.exampleTxHash,
    exampleBlockNumber: record.exampleBlockNumber,
    exampleAccount: record.exampleAccount,
    exampleCalldata: record.exampleCalldata,
  }
}

export class UndecodedUopsRepository extends BaseRepository {
  /**
   * Adds each count to the day stored before, as a day's blocks come in many
   * batches, and keeps the day's first example
   */
  async addMany(records: UndecodedUopsRecord[]): Promise<number> {
    if (records.length === 0) return 0

    const rows = records.map(toRow)
    await this.batch(rows, 5_000, async (batch) => {
      await this.db
        .insertInto('UndecodedUops')
        .values(batch)
        .onConflict((cb) =>
          cb.columns(['chain', 'timestamp', 'selector']).doUpdateSet({
            count: sql`"UndecodedUops"."count" + excluded."count"`,
          }),
        )
        .execute()
    })
    return records.length
  }

  async getSince(fromInclusive: UnixTime): Promise<UndecodedUopsRecord[]> {
    const rows = await this.db
      .selectFrom('UndecodedUops')
      .selectAll()
      .where('timestamp', '>=', UnixTime.toDate(fromInclusive))
      .orderBy('timestamp', 'asc')
      .execute()
    return rows.map(toRecord)
  }

  /** The first day each selector was seen on each chain */
  async getFirstSeen(): Promise<UndecodedUopsFirstSeen[]> {
    const rows = await this.db
      .selectFrom('UndecodedUops')
      .select((eb) => [
        'chain',
        'selector',
        eb.fn.min('timestamp').as('timestamp'),
      ])
      .groupBy(['chain', 'selector'])
      .execute()
    return rows.map((row) => ({
      chain: row.chain,
      selector: row.selector,
      timestamp: UnixTime.fromDate(row.timestamp),
    }))
  }

  async deleteAll(): Promise<number> {
    const result = await this.db.deleteFrom('UndecodedUops').executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
