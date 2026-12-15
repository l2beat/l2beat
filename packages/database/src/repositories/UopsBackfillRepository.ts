import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import type { Selectable } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { UopsBackfill } from '../kysely/generated/types'

export type UopsBackfillStatus =
  | 'queued'
  | 'running'
  | 'paused'
  | 'computed'
  | 'applied'
  | 'cancelled'
  | 'failed'
  | 'stale'
  | 'reverted'

export interface UopsBackfillRecord
  extends Omit<Selectable<UopsBackfill>, 'firstDay' | 'lastDay'> {
  projectId: ProjectId
  firstDay: UnixTime
  lastDay: UnixTime
  status: UopsBackfillStatus
}

type NewJob = Pick<
  UopsBackfillRecord,
  | 'id'
  | 'projectId'
  | 'firstDay'
  | 'lastDay'
  | 'rulesHash'
  | 'adjustCountHash'
  | 'createdBy'
  | 'commitSha'
  | 'note'
>

function toRecord(row: Selectable<UopsBackfill>): UopsBackfillRecord {
  return {
    ...row,
    projectId: ProjectId(row.projectId),
    firstDay: UnixTime.fromDate(row.firstDay),
    lastDay: UnixTime.fromDate(row.lastDay),
    status: row.status as UopsBackfillStatus,
  }
}

export class UopsBackfillRepository extends BaseRepository {
  async insert(job: NewJob) {
    await this.db
      .insertInto('UopsBackfill')
      .values({
        ...job,
        firstDay: UnixTime.toDate(job.firstDay),
        lastDay: UnixTime.toDate(job.lastDay),
        status: 'queued',
      })
      .execute()
  }

  async getAll() {
    const rows = await this.db
      .selectFrom('UopsBackfill')
      .selectAll()
      .orderBy('createdAt', 'desc')
      .execute()
    return rows.map(toRecord)
  }

  async findRunnable(projectId: ProjectId) {
    const row = await this.db
      .selectFrom('UopsBackfill')
      .selectAll()
      .where('projectId', '=', projectId)
      .where('status', 'in', ['queued', 'running'])
      .executeTakeFirst()
    return row && toRecord(row)
  }

  async hasConflict(
    projectId: ProjectId,
    firstDay: UnixTime,
    lastDay: UnixTime,
  ) {
    const row = await this.db
      .selectFrom('UopsBackfill')
      .select('id')
      .where('projectId', '=', projectId)
      .where((eb) =>
        eb.or([
          eb('status', 'in', ['queued', 'running', 'paused']),
          eb.and([
            eb('status', '=', 'computed'),
            eb('lastDay', '>=', UnixTime.toDate(firstDay)),
            eb('firstDay', '<=', UnixTime.toDate(lastDay)),
          ]),
        ]),
      )
      .executeTakeFirst()
    return !!row
  }

  async getById(id: string, forUpdate = false) {
    let query = this.db
      .selectFrom('UopsBackfill')
      .selectAll()
      .where('id', '=', id)
    if (forUpdate) query = query.forUpdate()
    return toRecord(await query.executeTakeFirstOrThrow())
  }

  async update(
    id: string,
    expected: UopsBackfillStatus,
    changes: Partial<
      Omit<UopsBackfillRecord, keyof NewJob | 'createdAt' | 'updatedAt'>
    >,
  ) {
    const result = await this.db
      .updateTable('UopsBackfill')
      .set({ ...changes, updatedAt: new Date() })
      .where('id', '=', id)
      .where('status', '=', expected)
      .executeTakeFirst()
    return result.numUpdatedRows === 1n
  }

  async deleteAll() {
    await this.db.deleteFrom('UopsBackfill').execute()
  }
}
