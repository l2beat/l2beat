import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../../../test/database'
import { getClosedHeight } from './ClosedDayIndexer'

describeDatabase(getClosedHeight.name, (db) => {
  const projectId = ProjectId('base')
  const indexerId = 'activity_block_indexer::base'
  const day = UnixTime.toStartOf(UnixTime.now(), 'day') - UnixTime.DAY
  const height = UnixTime.toDays(day) + 1
  const row = { projectId, count: 1, uopsCount: 1 }

  beforeEach(async () => {
    await db.activity.addMany([
      { ...row, timestamp: day - 2 * UnixTime.DAY, start: 1, end: 5 },
      { ...row, timestamp: day, start: 6, end: 9 },
    ])
  })
  afterEach(async () => {
    await db.activity.deleteAll()
    await db.indexerState.deleteAll()
  })

  it('closes nothing before the live indexer has started', async () => {
    expect(await getClosedHeight(db, projectId)).toEqual(0)
  })

  // Why: at midnight the live indexer has every block of the day it knows
  // of, but it cannot tell yet that the day has no more.
  it('keeps a day open until a later block is indexed', async () => {
    await db.indexerState.upsert({ indexerId, safeHeight: 9 })
    expect(await getClosedHeight(db, projectId)).toEqual(height - 2)
    await db.indexerState.upsert({ indexerId, safeHeight: 10 })
    expect(await getClosedHeight(db, projectId)).toEqual(height)
  })

  it('closes a day without activity once a later day is closed', async () => {
    await db.indexerState.upsert({ indexerId, safeHeight: 10 })
    expect(await getClosedHeight(db, projectId)).toBeGreaterThanOrEqual(
      height - 1,
    )
  })
})
