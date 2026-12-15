import { UnixTime } from '@l2beat/shared-pure'
import { BaseRepository } from '../BaseRepository'

export interface LiveChainHeadRecord {
  chain: string
  revision: string
  number: number
  hash: string
  parentHash: string
  timestamp: UnixTime
}

export class LiveChainHeadRepository extends BaseRepository {
  async find(
    chain: string,
    forUpdate = false,
  ): Promise<LiveChainHeadRecord | undefined> {
    const query = this.db
      .selectFrom('LiveChainHead')
      .selectAll()
      .where('chain', '=', chain)
    const row = await (forUpdate ? query.forUpdate() : query).executeTakeFirst()
    return row && { ...row, timestamp: UnixTime.fromDate(row.timestamp) }
  }

  /** A concurrent first insert fails and is retried against the winner's head. */
  async insert(record: LiveChainHeadRecord) {
    await this.db
      .insertInto('LiveChainHead')
      .values({ ...record, timestamp: UnixTime.toDate(record.timestamp) })
      .execute()
  }

  async update(record: LiveChainHeadRecord) {
    await this.db
      .updateTable('LiveChainHead')
      .set({ ...record, timestamp: UnixTime.toDate(record.timestamp) })
      .where('chain', '=', record.chain)
      .execute()
  }
}
