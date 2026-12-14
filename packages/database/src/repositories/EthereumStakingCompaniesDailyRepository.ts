import { UnixTime } from '@l2beat/shared-pure'
import type { Insertable, Selectable } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { EthereumStakingCompaniesDaily } from '../kysely/generated/types'

/**
 * The organisations staking the most ETH outside the protocols whose
 * validators we read ourselves, from the Stakalytics attributed validator set
 * (pintail.xyz/staking, CC BY 4.0) on the day it runs to.
 */
export interface EthereumStakingCompaniesDailyRecord {
  /** Start of the UTC day of `epochTimestamp`. */
  timestamp: UnixTime
  /** The beacon epoch the dataset runs to. */
  epoch: number
  /** When that epoch starts. */
  epochTimestamp: UnixTime
  /** Effective balance of every active validator in the dataset, in ETH. */
  totalEth: number
  /**
   * Of it, in ETH, what is attributed from contracts or recorded evidence to
   * an organisation other than the protocols we read ourselves, including
   * the organisations too small to be listed. Stake attributed by a heuristic
   * is left out.
   */
  attributedEth: number
  /**
   * Each with at least 0.1% of `totalEth` in `eth` and `inferredEth` together,
   * the largest first.
   */
  companies: StakingCompanyRecord[]
}

export interface StakingCompanyRecord {
  /** The dataset's organisation id. */
  id: string
  name: string
  /** The dataset's kind, such as exchange or treasury_company. */
  kind: string
  /**
   * Effective balance of its validators attributed from contracts or
   * recorded evidence, in ETH.
   */
  eth: number
  validators: number
  /**
   * Effective balance of its validators attributed by a heuristic, such as
   * graffiti, relay registrations or exchange withdrawal addresses, in ETH.
   */
  inferredEth: number
  inferredValidators: number
}

function toRecord(
  row: Selectable<EthereumStakingCompaniesDaily>,
): EthereumStakingCompaniesDailyRecord {
  return {
    timestamp: UnixTime.fromDate(row.timestamp),
    epoch: row.epoch,
    epochTimestamp: UnixTime.fromDate(row.epochTimestamp),
    totalEth: row.totalEth,
    attributedEth: row.attributedEth,
    companies: row.companies as StakingCompanyRecord[],
  }
}

function toRow(
  record: EthereumStakingCompaniesDailyRecord,
): Insertable<EthereumStakingCompaniesDaily> {
  return {
    timestamp: UnixTime.toDate(record.timestamp),
    epoch: record.epoch,
    epochTimestamp: UnixTime.toDate(record.epochTimestamp),
    totalEth: record.totalEth,
    attributedEth: record.attributedEth,
    companies: JSON.stringify(record.companies),
  }
}

export class EthereumStakingCompaniesDailyRepository extends BaseRepository {
  /** A second release for the same day replaces the first. */
  async upsert(record: EthereumStakingCompaniesDailyRecord): Promise<void> {
    await this.db
      .insertInto('EthereumStakingCompaniesDaily')
      .values(toRow(record))
      .onConflict((cb) =>
        cb.column('timestamp').doUpdateSet((eb) => ({
          epoch: eb.ref('excluded.epoch'),
          epochTimestamp: eb.ref('excluded.epochTimestamp'),
          totalEth: eb.ref('excluded.totalEth'),
          attributedEth: eb.ref('excluded.attributedEth'),
          companies: eb.ref('excluded.companies'),
        })),
      )
      .execute()
  }

  async findLatest(): Promise<EthereumStakingCompaniesDailyRecord | undefined> {
    const row = await this.db
      .selectFrom('EthereumStakingCompaniesDaily')
      .selectAll()
      .orderBy('timestamp', 'desc')
      .limit(1)
      .executeTakeFirst()
    return row && toRecord(row)
  }

  async getAll(): Promise<EthereumStakingCompaniesDailyRecord[]> {
    const rows = await this.db
      .selectFrom('EthereumStakingCompaniesDaily')
      .selectAll()
      .orderBy('timestamp', 'asc')
      .execute()
    return rows.map(toRecord)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db
      .deleteFrom('EthereumStakingCompaniesDaily')
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
