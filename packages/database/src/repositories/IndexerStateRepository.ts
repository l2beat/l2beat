import { UnixTime } from '@l2beat/shared-pure'
import { type Insertable, type Selectable, sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { IndexerState } from '../kysely/generated/types'

export interface IndexerStateRecord {
  indexerId: string
  safeHeight: number
  // TODO: make it required in every indexer
  configHash?: string
  // TODO: phase out minTimestamp
  minTimestamp?: UnixTime
}

export function toRow(record: IndexerStateRecord): Insertable<IndexerState> {
  return {
    ...record,
    minTimestamp:
      record.minTimestamp !== undefined
        ? UnixTime.toDate(record.minTimestamp)
        : undefined,
  }
}

export function toRecord(row: Selectable<IndexerState>): IndexerStateRecord {
  return {
    ...row,
    configHash: row.configHash ?? undefined,
    minTimestamp: row.minTimestamp
      ? UnixTime.fromDate(row.minTimestamp)
      : undefined,
  }
}

export class IndexerStateRepository extends BaseRepository {
  async upsert(record: IndexerStateRecord): Promise<void> {
    await this.upsertMany([record])
  }

  async upsertMany(records: IndexerStateRecord[]): Promise<number> {
    const rows = records.map(toRow)
    await this.batch(rows, 1_000, async (batch) => {
      await this.db
        .insertInto('IndexerState')
        .values(batch)
        .onConflict((cb) =>
          cb.column('indexerId').doUpdateSet((eb) => ({
            safeHeight: eb.ref('excluded.safeHeight'),
            configHash: eb.ref('excluded.configHash'),
            minTimestamp: eb.ref('excluded.minTimestamp'),
          })),
        )
        .execute()
    })
    return records.length
  }

  async getByIndexerIds(ids: string[]) {
    if (ids.length === 0) return []

    const rows = await this.db
      .selectFrom('IndexerState')
      .selectAll()
      .where('indexerId', 'in', ids)
      .execute()
    return rows.map(toRecord)
  }

  async lockSafeHeight(indexerId: string) {
    const row = await this.db
      .selectFrom('IndexerState')
      .select('safeHeight')
      .where('indexerId', '=', indexerId)
      .forUpdate()
      .executeTakeFirst()
    return row?.safeHeight
  }

  async findByIndexerId(
    indexerId: string,
  ): Promise<IndexerStateRecord | undefined> {
    const row = await this.db
      .selectFrom('IndexerState')
      .selectAll()
      .where('indexerId', '=', indexerId)
      .limit(1)
      .executeTakeFirst()
    return row && toRecord(row)
  }

  async updateSafeHeight(
    indexerId: string,
    safeHeight: number,
  ): Promise<number> {
    const result = await this.db
      .updateTable('IndexerState')
      .set('safeHeight', safeHeight)
      .where('indexerId', '=', indexerId)
      .executeTakeFirst()
    return Number(result.numUpdatedRows)
  }

  /** Changes the version (see getVersion) and nothing else. */
  async touch(indexerId: string): Promise<number> {
    const result = await this.db
      .updateTable('IndexerState')
      .set((eb) => ({ safeHeight: eb.ref('safeHeight') }))
      .where('indexerId', '=', indexerId)
      .executeTakeFirst()
    return Number(result.numUpdatedRows)
  }

  /**
   * Changes whenever a transaction that wrote the state of any indexer with
   * the prefix commits, also when it wrote the values it already had: Postgres
   * stamps every row version with the id of the transaction that wrote it
   * (xmin).
   *
   * Hashed with the indexer's id, because a transaction that commits after a
   * newer one lowers xmin: max(xmin) or sum(xmin) could end up at a value they
   * had before. Undefined without records.
   */
  async getVersion(indexerIdPrefix: string): Promise<string | undefined> {
    const row = await this.db
      .selectFrom('IndexerState')
      .select(
        sql<
          string | null
        >`sum(hashtextextended("indexerId" || ':' || xmin::text, 0))`.as(
          'version',
        ),
      )
      .where(sql<boolean>`starts_with("indexerId", ${indexerIdPrefix})`)
      .executeTakeFirstOrThrow()
    return row.version ?? undefined
  }

  async getAll(): Promise<IndexerStateRecord[]> {
    const rows = await this.db.selectFrom('IndexerState').selectAll().execute()
    return rows.map(toRecord)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db.deleteFrom('IndexerState').executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
