import type { Insertable, Selectable } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { IndexerConfiguration } from '../kysely/generated/types'

export interface IndexerConfigurationRecord {
  id: string
  indexerId: string
  properties: string
  currentHeight: number | null
  minHeight: number
  maxHeight: number | null
}

export function toRecord(
  row: Selectable<IndexerConfiguration>,
): IndexerConfigurationRecord {
  return row
}

export function toRecordWithoutIndexerId(
  row: Selectable<Omit<IndexerConfiguration, 'indexerId'>>,
): Omit<IndexerConfigurationRecord, 'indexerId'> {
  return {
    id: row.id,
    properties: row.properties,
    currentHeight: row.currentHeight,
    minHeight: row.minHeight,
    maxHeight: row.maxHeight,
  }
}

export function toRow(
  record: IndexerConfigurationRecord,
): Insertable<IndexerConfiguration> {
  return record
}

export class IndexerConfigurationRepository extends BaseRepository {
  /**
   * Locks an indexer's saved configurations, then reads them. Row locks do not
   * stop an insert, so a writer that adds configurations has to call this
   * first too. The read is a separate statement: the locking one does not see
   * a configuration committed while it waited.
   */
  async lockByIndexerId(indexerId: string) {
    await this.db
      .selectFrom('IndexerConfiguration')
      .select('id')
      .where('indexerId', '=', indexerId)
      .orderBy('id')
      .forUpdate()
      .execute()
    return await this.getConfigurationsWithoutIndexerId(indexerId)
  }

  async upsertMany(record: IndexerConfigurationRecord[]): Promise<number> {
    if (record.length === 0) return 0

    const rows = record.map(toRow)
    await this.batch(rows, 5_000, async (batch) => {
      await this.db
        .insertInto('IndexerConfiguration')
        .values(batch)
        .onConflict((cb) =>
          cb.column('id').doUpdateSet((eb) => ({
            id: eb.ref('excluded.id'),
            indexerId: eb.ref('excluded.indexerId'),
            properties: eb.ref('excluded.properties'),
            currentHeight: eb.ref('excluded.currentHeight'),
            minHeight: eb.ref('excluded.minHeight'),
            maxHeight: eb.ref('excluded.maxHeight'),
          })),
        )
        .execute()
    })
    return record.length
  }

  async insertMany(records: IndexerConfigurationRecord[]): Promise<number> {
    if (records.length === 0) return 0
    const rows = records.map(toRow)
    await this.batch(rows, 5_000, async (batch) => {
      await this.db.insertInto('IndexerConfiguration').values(batch).execute()
    })
    return records.length
  }

  async getByIndexerId(
    indexerId: string,
  ): Promise<IndexerConfigurationRecord[]> {
    const rows = await this.db
      .selectFrom('IndexerConfiguration')
      .selectAll()
      .where('indexerId', '=', indexerId)
      .execute()
    return rows.map(toRecord)
  }

  async getByIndexerIds(indexerIds: string[]) {
    if (indexerIds.length === 0) return []

    const rows = await this.db
      .selectFrom('IndexerConfiguration')
      .selectAll()
      .where('indexerId', 'in', indexerIds)
      .execute()
    return rows.map(toRecord)
  }

  async getConfigurationsWithoutIndexerId(
    indexerId: string,
  ): Promise<Omit<IndexerConfigurationRecord, 'indexerId'>[]> {
    const rows = await this.db
      .selectFrom('IndexerConfiguration')
      .select(['id', 'maxHeight', 'minHeight', 'currentHeight', 'properties'])
      .where('indexerId', '=', indexerId)
      .execute()
    return rows.map(toRecordWithoutIndexerId)
  }

  /** WARNING: Use only if you are sure there will be a reasonable amount of configurations */
  async getByConfigurationIds(configurationIds: string[]) {
    if (configurationIds.length === 0) return []

    const rows = await this.db
      .selectFrom('IndexerConfiguration')
      .selectAll()
      .where('id', 'in', configurationIds)
      .execute()
    return rows.map(toRecord)
  }

  async getIdsByIndexer(indexerId: string): Promise<string[]> {
    const rows = await this.db
      .selectFrom('IndexerConfiguration')
      .select('id')
      .where('indexerId', '=', indexerId)
      .execute()
    return rows.map((r) => r.id)
  }

  async updateCurrentHeights(
    indexerId: string,
    currentHeight: number | null,
    configurationIds?: string[],
  ): Promise<void> {
    let query = this.db
      .updateTable('IndexerConfiguration')
      .set('currentHeight', currentHeight)
      .where('indexerId', '=', indexerId)
      .where('minHeight', '<=', currentHeight)
      .where((eb) =>
        eb.or([
          eb('maxHeight', 'is', null),
          eb('maxHeight', '>=', currentHeight),
        ]),
      )
      .where((eb) =>
        eb.or([
          eb('currentHeight', 'is', null),
          eb('currentHeight', '<', currentHeight),
        ]),
      )
    if (configurationIds) {
      query = query.where('id', 'in', configurationIds)
    }
    await query.execute()
  }

  async deleteConfigurations(
    indexerId: string,
    ids: string[],
  ): Promise<number> {
    if (ids.length === 0) return 0

    await this.batch(ids, 10_000, async (batch) => {
      await this.db
        .deleteFrom('IndexerConfiguration')
        .where('indexerId', '=', indexerId)
        .where('id', 'in', batch)
        .executeTakeFirst()
    })

    return Number(ids.length)
  }

  async getAll(): Promise<IndexerConfigurationRecord[]> {
    const rows = await this.db
      .selectFrom('IndexerConfiguration')
      .selectAll()
      .execute()
    return rows.map(toRecord)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db
      .deleteFrom('IndexerConfiguration')
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
