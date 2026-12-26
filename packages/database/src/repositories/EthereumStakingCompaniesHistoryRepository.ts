import { UnixTime } from '@l2beat/shared-pure'
import { type Insertable, type Selectable, sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { EthereumStakingCompaniesHistory } from '../kysely/generated/types'

/**
 * A frame of the stake of the largest staking organisations over time, from
 * the Stakalytics attributed validator set (pintail.xyz/staking, CC BY 4.0).
 * There is a frame for the epoch Stakalytics reads the chain at each day, up
 * to the one a release runs to, and a release recomputes all of them with
 * its latest attributions.
 */
export interface EthereumStakingCompaniesHistoryRecord {
  /** When the frame's epoch starts. */
  timestamp: UnixTime
  /** The beacon epoch of the frame. */
  epoch: number
  /** Effective balance of every active validator at the frame, in ETH. */
  totalEth: number
  /**
   * By organisation id, the effective balance of the validators attributed
   * to it at the frame, in ETH: from contracts, recorded evidence or a
   * heuristic. An organisation without stake at the frame is left out.
   */
  companies: Record<string, number>
}

function toRecord(
  row: Selectable<EthereumStakingCompaniesHistory>,
): EthereumStakingCompaniesHistoryRecord {
  return {
    timestamp: UnixTime.fromDate(row.timestamp),
    epoch: row.epoch,
    totalEth: row.totalEth,
    companies: row.companies as Record<string, number>,
  }
}

function toRow(
  record: EthereumStakingCompaniesHistoryRecord,
): Insertable<EthereumStakingCompaniesHistory> {
  return {
    timestamp: UnixTime.toDate(record.timestamp),
    epoch: record.epoch,
    totalEth: record.totalEth,
    companies: JSON.stringify(record.companies),
  }
}

export class EthereumStakingCompaniesHistoryRepository extends BaseRepository {
  /**
   * Swaps every frame for those of a newer release in one transaction, so
   * the frames a reader gets never mix two releases. Frames that do not run
   * past the stored ones are not a newer release, and are left out.
   */
  async replaceAll(
    records: EthereumStakingCompaniesHistoryRecord[],
  ): Promise<void> {
    const rows = records.map(toRow)
    await this.transaction(async () => {
      // Two writers at once would each delete the old frames and keep both
      // of their own.
      await sql`LOCK TABLE "EthereumStakingCompaniesHistory" IN EXCLUSIVE MODE`.execute(
        this.db,
      )
      // Checked under the lock: a writer that waited for it may hold a
      // release older than the one stored meanwhile.
      const stored = await this.findLatest()
      const epoch = Math.max(...records.map((record) => record.epoch))
      if (stored && stored.epoch >= epoch) return
      await this.db.deleteFrom('EthereumStakingCompaniesHistory').execute()
      await this.batch(rows, 1_000, async (batch) => {
        await this.db
          .insertInto('EthereumStakingCompaniesHistory')
          .values(batch)
          .execute()
      })
    })
  }

  /** The frame at the epoch the stored release runs to. */
  async findLatest(): Promise<
    EthereumStakingCompaniesHistoryRecord | undefined
  > {
    const row = await this.db
      .selectFrom('EthereumStakingCompaniesHistory')
      .selectAll()
      .orderBy('timestamp', 'desc')
      .limit(1)
      .executeTakeFirst()
    return row && toRecord(row)
  }

  /** Oldest first. */
  async getAll(): Promise<EthereumStakingCompaniesHistoryRecord[]> {
    const rows = await this.db
      .selectFrom('EthereumStakingCompaniesHistory')
      .selectAll()
      .orderBy('timestamp', 'asc')
      .execute()
    return rows.map(toRecord)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db
      .deleteFrom('EthereumStakingCompaniesHistory')
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
