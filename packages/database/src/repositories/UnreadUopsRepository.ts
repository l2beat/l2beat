import { type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { type Insertable, sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { UnreadUops } from '../kysely/generated/types'

export type UnreadUopsKind = 'account' | 'contract'

/** What the UOPS counter does not read: a method, on a contract or not */
export interface UopsGapKey {
  projectId: ProjectId
  kind: UnreadUopsKind
  /** Empty for kind "account" */
  contract: string
  selector: string
}

export interface UnreadUopsRecord extends UopsGapKey {
  /** The start of the UTC day */
  timestamp: UnixTime
  /** The calls counted as one each: user operations or transactions */
  count: number
  /**
   * For kind "contract": the user operations the counter would add if the
   * contract were on its list. 0 for kind "account"
   */
  missed: number
}

/**
 * What one block adds to a gap. A block carries these from where it is
 * counted to where Activity sums it
 */
export interface BlockUnreadUops {
  kind: UnreadUopsKind
  contract: string
  selector: string
  count: number
  missed: number
  exampleTxHash: string
  exampleAccount: string | null
  exampleCalldata: string | null
}

function toRow(record: UnreadUopsRecord): Insertable<UnreadUops> {
  return {
    ...record,
    projectId: record.projectId.toString(),
    timestamp: UnixTime.toDate(record.timestamp),
  }
}

export class UnreadUopsRepository extends BaseRepository {
  /**
   * Adds each count to the one stored for the day, as blocks come in batches.
   * Takes one record per day and gap, like ActivityRepository.addMany
   */
  async addMany(records: UnreadUopsRecord[]): Promise<number> {
    if (records.length === 0) return 0

    const rows = records.map(toRow)
    await this.batch(rows, 5_000, async (batch) => {
      await this.db
        .insertInto('UnreadUops')
        .values(batch)
        .onConflict((cb) =>
          cb
            .columns(['projectId', 'timestamp', 'kind', 'contract', 'selector'])
            .doUpdateSet({
              count: sql`"UnreadUops"."count" + excluded."count"`,
              missed: sql`"UnreadUops"."missed" + excluded."missed"`,
            }),
        )
        .execute()
    })
    return records.length
  }

  /** With the project's Activity days, which are counted again */
  async deleteByProjectFrom(
    projectId: ProjectId,
    fromInclusive: UnixTime,
  ): Promise<number> {
    const result = await this.db
      .deleteFrom('UnreadUops')
      .where('projectId', '=', projectId.toString())
      .where('timestamp', '>=', UnixTime.toDate(fromInclusive))
      .executeTakeFirst()
    return Number(result.numDeletedRows)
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
