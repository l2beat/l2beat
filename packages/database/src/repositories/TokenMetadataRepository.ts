import type { TokenCategory } from '@l2beat/shared-pure'
import { type Insertable, type Selectable, sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { TokenMetadata } from '../kysely/generated/types'

export type TokenSource =
  | 'canonical'
  | 'custom-canonical'
  | 'external'
  | 'native'

export interface TokenMetadataRecord {
  projectId: string
  tokenId: string
  source: TokenSource
  category: TokenCategory
  isAssociated: boolean
}

export function toRecord(row: Selectable<TokenMetadata>): TokenMetadataRecord {
  return {
    projectId: row.projectId,
    tokenId: row.tokenId,
    source: row.source as TokenSource,
    category: row.category as TokenCategory,
    isAssociated: row.isAssociated,
  }
}

export function toRow(record: TokenMetadataRecord): Insertable<TokenMetadata> {
  return record
}

export class TokenMetadataRepository extends BaseRepository {
  async insertMany(records: TokenMetadataRecord[]) {
    if (records.length === 0) return 0

    const rows = records.map(toRow)
    await this.batch(rows, 1_000, async (batch) => {
      await this.db.insertInto('TokenMetadata').values(batch).execute()
    })
    return rows.length
  }

  async getAll(): Promise<TokenMetadataRecord[]> {
    const rows = await this.db.selectFrom('TokenMetadata').selectAll().execute()
    return rows.map(toRecord)
  }

  /**
   * Changes whenever the backend replaces the records, which it does as a
   * whole and in one transaction, so any row carries that transaction's id.
   */
  async getVersion(): Promise<string | undefined> {
    const row = await this.db
      .selectFrom('TokenMetadata')
      .select(sql<string>`xmin::text`.as('version'))
      .limit(1)
      .executeTakeFirst()
    return row?.version
  }

  async deleteAll(): Promise<number> {
    const result = await this.db.deleteFrom('TokenMetadata').executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
