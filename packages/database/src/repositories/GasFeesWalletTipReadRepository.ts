import { UnixTime } from '@l2beat/shared-pure'
import { type Insertable, sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { GasFeesWalletTipRead } from '../kysely/generated/types'
import type { GasFeesTier } from './GasFeesTipHourlyRepository'
import type { GasFeesWallet } from './GasFeesWalletTipRepository'

export interface GasFeesWalletTipReadRecord {
  wallet: GasFeesWallet
  option: string
  tier: GasFeesTier
  readAt: UnixTime
  tipGwei: number
  /** Our estimator's tip for the same tier at blockNumber */
  ourTipGwei: number
  blockNumber: number
}

/** One wallet option's reads over a period, as multiples of our estimate */
export interface GasFeesWalletScore {
  wallet: GasFeesWallet
  option: string
  tier: GasFeesTier
  reads: number
  firstReadAt: UnixTime
  lastReadAt: UnixTime
  /** Wallet tip over ours: the median read, and the 10th and 90th percentile reads */
  medianMultiple: number
  p10Multiple: number
  p90Multiple: number
  /** Share of reads where the wallet suggested less than our estimate, 0 to 1 */
  belowShare: number
}

function toRow(
  record: GasFeesWalletTipReadRecord,
): Insertable<GasFeesWalletTipRead> {
  return { ...record, readAt: UnixTime.toDate(record.readAt) }
}

export class GasFeesWalletTipReadRepository extends BaseRepository {
  async insertMany(records: GasFeesWalletTipReadRecord[]): Promise<number> {
    if (records.length === 0) return 0
    await this.batch(records, 2_000, async (batch) => {
      await this.db
        .insertInto('GasFeesWalletTipRead')
        .values(batch.map(toRow))
        .onConflict((cb) => cb.doNothing())
        .execute()
    })
    return records.length
  }

  /**
   * Each wallet option's reads from `from` on, summarised. Reads where our tip
   * was 0 have no multiple and are left out.
   */
  async getScores(from: UnixTime): Promise<GasFeesWalletScore[]> {
    const multiple = sql<number>`"tipGwei" / "ourTipGwei"`
    const rows = await this.db
      .selectFrom('GasFeesWalletTipRead')
      .select((eb) => [
        'wallet',
        'option',
        'tier',
        eb.fn.countAll<string>().as('reads'),
        eb.fn.min('readAt').as('firstReadAt'),
        eb.fn.max('readAt').as('lastReadAt'),
        sql<number>`percentile_cont(0.5) within group (order by ${multiple})`.as(
          'medianMultiple',
        ),
        sql<number>`percentile_cont(0.1) within group (order by ${multiple})`.as(
          'p10Multiple',
        ),
        sql<number>`percentile_cont(0.9) within group (order by ${multiple})`.as(
          'p90Multiple',
        ),
        sql<number>`avg(case when "tipGwei" < "ourTipGwei" then 1.0 else 0.0 end)`.as(
          'belowShare',
        ),
      ])
      .where('readAt', '>=', UnixTime.toDate(from))
      .where('ourTipGwei', '>', 0)
      .groupBy(['wallet', 'option', 'tier'])
      .orderBy('wallet', 'asc')
      .orderBy('option', 'asc')
      .execute()
    return rows.map((row) => ({
      wallet: row.wallet as GasFeesWallet,
      option: row.option,
      tier: row.tier as GasFeesTier,
      reads: Number(row.reads),
      firstReadAt: UnixTime.fromDate(row.firstReadAt),
      lastReadAt: UnixTime.fromDate(row.lastReadAt),
      medianMultiple: Number(row.medianMultiple),
      p10Multiple: Number(row.p10Multiple),
      p90Multiple: Number(row.p90Multiple),
      belowShare: Number(row.belowShare),
    }))
  }

  /** Removes the reads older than `timestamp`. */
  async deleteReadBefore(timestamp: UnixTime): Promise<number> {
    const result = await this.db
      .deleteFrom('GasFeesWalletTipRead')
      .where('readAt', '<', UnixTime.toDate(timestamp))
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db
      .deleteFrom('GasFeesWalletTipRead')
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
