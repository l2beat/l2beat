import { UnixTime } from '@l2beat/shared-pure'
import { BaseRepository } from '../BaseRepository'

export interface LivePrivacyCheckpointRecord {
  number: number
  hash: string
  parentHash: string
  timestamp: UnixTime
  windowFrom: UnixTime
}

export interface LivePrivacyEventRecord {
  configurationId: string
  blockNumber: number
  blockHash: string
  timestamp: UnixTime
  txHash: string
  logIndex: number
  count: number
  amount: bigint
}

export class LivePrivacyRepository extends BaseRepository {
  async checkpoint(
    atOrBefore?: number,
  ): Promise<LivePrivacyCheckpointRecord | undefined> {
    let query = this.db.selectFrom('LivePrivacyCheckpoint').selectAll()
    if (atOrBefore !== undefined) {
      query = query.where('number', '<=', atOrBefore)
    }
    const row = await query
      .orderBy('number', 'desc')
      .limit(1)
      .executeTakeFirst()
    return (
      row && {
        ...row,
        timestamp: UnixTime.fromDate(row.timestamp),
        windowFrom: UnixTime.fromDate(row.windowFrom),
      }
    )
  }

  async events(
    from: UnixTime,
    toBlock: number,
  ): Promise<LivePrivacyEventRecord[]> {
    const rows = await this.db
      .selectFrom('LivePrivacyEvent')
      .selectAll()
      .where('timestamp', '>=', UnixTime.toDate(from))
      .where('blockNumber', '<=', toBlock)
      .orderBy('blockNumber')
      .orderBy('logIndex')
      .orderBy('configurationId')
      .execute()
    return rows.map((row) => ({
      ...row,
      timestamp: UnixTime.fromDate(row.timestamp),
      amount: BigInt(row.amount),
    }))
  }

  async append(
    end: LivePrivacyCheckpointRecord,
    events: LivePrivacyEventRecord[],
  ) {
    await this.transaction(async () => {
      const cutoff = UnixTime.toDate(end.windowFrom)
      await this.db
        .deleteFrom('LivePrivacyEvent')
        .where('timestamp', '<', cutoff)
        .execute()
      await this.db
        .deleteFrom('LivePrivacyCheckpoint')
        .where('timestamp', '<', cutoff)
        .execute()
      await this.batch(events, 2000, async (batch) => {
        await this.db
          .insertInto('LivePrivacyEvent')
          .values(
            batch.map((row) => ({
              ...row,
              timestamp: UnixTime.toDate(row.timestamp),
              amount: row.amount.toString(),
            })),
          )
          .execute()
      })
      // Even an empty range has a durable, hash-bearing end.
      await this.db
        .insertInto('LivePrivacyCheckpoint')
        .values({
          ...end,
          timestamp: UnixTime.toDate(end.timestamp),
          windowFrom: cutoff,
        })
        .execute()
    })
  }

  async rewind(height: number) {
    await this.transaction(async () => {
      await this.db
        .deleteFrom('LivePrivacyCheckpoint')
        .where('number', '>', height)
        .execute()
      // The boundary may be inside a range. Replay from the last complete one.
      const last = await this.checkpoint()
      await this.db
        .deleteFrom('LivePrivacyEvent')
        .where('blockNumber', '>', last?.number ?? 0)
        .execute()
    })
  }
}
