import { BaseRepository } from '../BaseRepository'

export interface UopsBackfillCheckpointRecord {
  projectId: string
  /** Hash of what the progress depends on. Another key starts the day over. */
  key: string
  nextBlock: number
  /** JSON, owned by the recount */
  state: string
}

export class UopsBackfillCheckpointRepository extends BaseRepository {
  async findByProjectId(
    projectId: string,
  ): Promise<UopsBackfillCheckpointRecord | undefined> {
    return await this.db
      .selectFrom('UopsBackfillCheckpoint')
      .selectAll()
      .where('projectId', '=', projectId)
      .executeTakeFirst()
  }

  /** Replaces the project's checkpoint: it has one, for the day it is on */
  async upsert(record: UopsBackfillCheckpointRecord): Promise<void> {
    await this.db
      .insertInto('UopsBackfillCheckpoint')
      .values(record)
      .onConflict((cb) =>
        cb.column('projectId').doUpdateSet((eb) => ({
          key: eb.ref('excluded.key'),
          nextBlock: eb.ref('excluded.nextBlock'),
          state: eb.ref('excluded.state'),
        })),
      )
      .execute()
  }

  async deleteByProjectId(projectId: string): Promise<number> {
    const result = await this.db
      .deleteFrom('UopsBackfillCheckpoint')
      .where('projectId', '=', projectId)
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db
      .deleteFrom('UopsBackfillCheckpoint')
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}
