import { UnixTime } from '@l2beat/shared-pure'
import { type Insertable, type Selectable, sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { UnreadUops } from '../kysely/generated/types'

export type UnreadUopsKind = 'account' | 'contract'

export interface UnreadUopsRecord {
  chain: string
  /** The start of the UTC day */
  timestamp: UnixTime
  kind: UnreadUopsKind
  /** Empty for kind "account" */
  contract: string
  selector: string
  count: number
  /**
   * For kind "contract": the calls or user operations in the batches, of
   * which the counter counted each batch as one. 0 for kind "account"
   */
  entries: number
  exampleTxHash: string
  exampleBlockNumber: number
  exampleAccount: string | null
  exampleCalldata: string | null
}

export interface UnreadUopsFirstSeen {
  chain: string
  kind: UnreadUopsKind
  contract: string
  selector: string
  timestamp: UnixTime
}

function toRecord(row: Selectable<UnreadUops>): UnreadUopsRecord {
  return {
    chain: row.chain,
    timestamp: UnixTime.fromDate(row.timestamp),
    kind: row.kind as UnreadUopsKind,
    contract: row.contract,
    selector: row.selector,
    count: row.count,
    entries: row.entries,
    exampleTxHash: row.exampleTxHash,
    exampleBlockNumber: row.exampleBlockNumber,
    exampleAccount: row.exampleAccount,
    exampleCalldata: row.exampleCalldata,
  }
}

function toRow(record: UnreadUopsRecord): Insertable<UnreadUops> {
  return { ...record, timestamp: UnixTime.toDate(record.timestamp) }
}

/** The stored example, unless it has no calldata and the new one has */
function keepExample<T>(column: keyof UnreadUops) {
  return sql<T>`case when "UnreadUops"."exampleCalldata" is null and excluded."exampleCalldata" is not null then excluded.${sql.ref(column)} else "UnreadUops".${sql.ref(column)} end`
}

export class UnreadUopsRepository extends BaseRepository {
  /** Adds each count to the one stored for the day, as blocks come in batches */
  async addMany(records: UnreadUopsRecord[]): Promise<number> {
    if (records.length === 0) return 0

    const rows = records.map(toRow)
    await this.batch(rows, 5_000, async (batch) => {
      await this.db
        .insertInto('UnreadUops')
        .values(batch)
        .onConflict((cb) =>
          cb
            .columns(['chain', 'timestamp', 'kind', 'contract', 'selector'])
            .doUpdateSet({
              count: sql`"UnreadUops"."count" + excluded."count"`,
              entries: sql`"UnreadUops"."entries" + excluded."entries"`,
              exampleTxHash: keepExample<string>('exampleTxHash'),
              exampleBlockNumber: keepExample<number>('exampleBlockNumber'),
              exampleAccount: keepExample<string | null>('exampleAccount'),
              exampleCalldata: keepExample<string | null>('exampleCalldata'),
            }),
        )
        .execute()
    })
    return records.length
  }

  async getInRange(
    fromInclusive: UnixTime,
    toExclusive: UnixTime,
  ): Promise<UnreadUopsRecord[]> {
    const rows = await this.db
      .selectFrom('UnreadUops')
      .selectAll()
      .where('timestamp', '>=', UnixTime.toDate(fromInclusive))
      .where('timestamp', '<', UnixTime.toDate(toExclusive))
      .orderBy('timestamp', 'asc')
      .execute()
    return rows.map(toRecord)
  }

  /** The first day each method was seen on each chain */
  async getFirstSeen(): Promise<UnreadUopsFirstSeen[]> {
    const rows = await this.db
      .selectFrom('UnreadUops')
      .select((eb) => [
        'chain',
        'kind',
        'contract',
        'selector',
        eb.fn.min('timestamp').as('timestamp'),
      ])
      .groupBy(['chain', 'kind', 'contract', 'selector'])
      .execute()
    return rows.map((row) => ({
      chain: row.chain,
      kind: row.kind as UnreadUopsKind,
      contract: row.contract,
      selector: row.selector,
      timestamp: UnixTime.fromDate(row.timestamp),
    }))
  }

  async deleteBefore(timestamp: UnixTime): Promise<number> {
    const result = await this.db
      .deleteFrom('UnreadUops')
      .where('timestamp', '<', UnixTime.toDate(timestamp))
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db.deleteFrom('UnreadUops').executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
