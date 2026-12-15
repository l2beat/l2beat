import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import type { Selectable } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { UopsBackfill } from '../kysely/generated/types'

export type UopsBackfillStatus =
  | 'running'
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
  | 'allowDecrease'
  | 'commitSha'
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
        status: 'running',
      })
      .execute()
  }

  async findById(id: string) {
    const row = await this.db
      .selectFrom('UopsBackfill')
      .selectAll()
      .where('id', '=', id)
      .executeTakeFirst()
    return row && toRecord(row)
  }

  async findActive(projectId: ProjectId) {
    const row = await this.db
      .selectFrom('UopsBackfill')
      .selectAll()
      .where('projectId', '=', projectId)
      .where('status', 'in', ['running', 'computed'])
      .executeTakeFirst()
    return row && toRecord(row)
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
