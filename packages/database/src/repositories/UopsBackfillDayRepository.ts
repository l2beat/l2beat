import { UnixTime } from '@l2beat/shared-pure'
import type { Selectable } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { UopsBackfillDay } from '../kysely/generated/types'

export interface UopsBackfillHour {
  timestamp: UnixTime
  storedCount: number
  storedUopsCount: number | null
  count: number
  uopsCount: number
}

export interface UopsBackfillDayRecord
  extends Omit<Selectable<UopsBackfillDay>, 'day'> {
  day: UnixTime
  status: 'pending' | 'passed' | 'skipped'
  hours: UopsBackfillHour[]
}

function toRecord(row: Selectable<UopsBackfillDay>): UopsBackfillDayRecord {
  return {
    ...row,
    day: UnixTime.fromDate(row.day),
    status: row.status as UopsBackfillDayRecord['status'],
    hours: row.hours as UopsBackfillHour[],
  }
}

export class UopsBackfillDayRepository extends BaseRepository {
  async insertMany(days: UopsBackfillDayRecord[]) {
    if (!days.length) return
    await this.db
      .insertInto('UopsBackfillDay')
      .values(
        days.map((row) => ({
          ...row,
          day: UnixTime.toDate(row.day),
          hours: JSON.stringify(row.hours),
        })),
      )
      .execute()
  }

  async getByBackfillId(id: string) {
    const rows = await this.db
      .selectFrom('UopsBackfillDay')
      .selectAll()
      .where('backfillId', '=', id)
      .orderBy('day')
      .execute()
    return rows.map(toRecord)
  }

  async getProgress() {
    return await this.db
      .selectFrom('UopsBackfillDay')
      .select(['backfillId', 'start', 'end', 'nextBlock', 'status'])
      .execute()
  }

  /** Caller holds the running job's lock. Never overwrite the original daily snapshot. */
  async checkpoint(row: UopsBackfillDayRecord, expectedNextBlock: number) {
    const { nextBlock, lastHash, count, uopsCount, status, note } = row
    const result = await this.db
      .updateTable('UopsBackfillDay')
      .set({
        nextBlock,
        lastHash,
        count,
        uopsCount,
        status,
        note,
        hours: JSON.stringify(row.hours),
      })
      .where('backfillId', '=', row.backfillId)
      .where('day', '=', UnixTime.toDate(row.day))
      .where('status', '=', 'pending')
      .where('nextBlock', '=', expectedNextBlock)
      .executeTakeFirst()
    return result.numUpdatedRows === 1n
  }
}
