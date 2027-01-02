import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import {
  type LiquidStakingSnapshotRecord,
  LiquidStakingSnapshotRepository,
} from './LiquidStakingSnapshotRepository'

describeDatabase(LiquidStakingSnapshotRepository.name, (db) => {
  const repository = db.liquidStakingSnapshot

  afterEach(async () => {
    await repository.deleteAll()
  })

  it('upserts by configuration and timestamp, keeping bigints exact', async () => {
    await repository.upsertMany([record('a', 1), record('b', 1)])
    const updated = {
      ...record('a', 1),
      exchangeRate: 1_234_567_890_123_456_789_012n,
      retiredLastRequestId: 7,
      retiredLastFinalizedRequestId: 6,
      instantExitEth: 5n,
      instantExitFeeBps: 30,
      marketExitEth: 99_953_000_000_000_000_000n,
      marketExitValueEth: 10n ** 20n,
    }
    await repository.upsertMany([updated])

    expect(await repository.getAll()).toEqualUnsorted([updated, record('b', 1)])
  })

  it('gets the projects in a range, oldest first', async () => {
    await repository.upsertMany([
      record('a', 3),
      record('a', 1),
      record('b', 2),
      record('a', 9),
    ])

    expect(
      await repository.getByProjectsInRange(
        ['project-a', 'project-b'],
        UnixTime(UnixTime.HOUR),
        UnixTime(3 * UnixTime.HOUR),
      ),
    ).toEqual([record('a', 1), record('b', 2), record('a', 3)])
  })

  it('gets only the snapshots that start a day', async () => {
    await repository.upsertMany([
      record('a', 0),
      record('a', 1),
      record('a', 24),
      record('b', 24),
      record('a', 48),
    ])

    expect(
      await repository.getDayStartsByProjectsInRange(
        ['project-a'],
        UnixTime(0),
        UnixTime(24 * UnixTime.HOUR),
      ),
    ).toEqual([record('a', 0), record('a', 24)])
  })

  // A backfill checks each block returned on chain, so the shared ones must
  // come once and the conflicting ones must all come.
  it('gets each different block of the hours in a range once', async () => {
    const conflicting = { ...record('b', 3), blockNumber: 33 }
    await repository.upsertMany([
      record('a', 1),
      record('a', 2),
      record('b', 2),
      record('a', 3),
      conflicting,
      record('a', 4),
    ])

    expect(
      await repository.getBlockNumbersInRange(
        ['project-a', 'project-b'],
        UnixTime(2 * UnixTime.HOUR),
        UnixTime(3 * UnixTime.HOUR),
      ),
    ).toEqualUnsorted([
      { timestamp: UnixTime(2 * UnixTime.HOUR), blockNumber: 2 },
      { timestamp: UnixTime(3 * UnixTime.HOUR), blockNumber: 3 },
      { timestamp: UnixTime(3 * UnixTime.HOUR), blockNumber: 33 },
    ])
  })

  it('gets the projects with a snapshot since a time', async () => {
    await repository.upsertMany([
      record('a', 1),
      record('a', 5),
      record('b', 2),
      record('b', 9),
    ])

    expect(
      await repository.getProjectIdsWithSnapshotsSince(
        ['project-a'],
        UnixTime(3 * UnixTime.HOUR),
      ),
    ).toEqual(['project-a'])
    expect(
      await repository.getProjectIdsWithSnapshotsSince(
        ['project-a', 'project-b'],
        UnixTime(6 * UnixTime.HOUR),
      ),
    ).toEqual(['project-b'])
  })

  it('deletes by configuration and by time range', async () => {
    await repository.upsertMany([
      record('a', 1),
      record('a', 2),
      record('a', 3),
      record('b', 1),
    ])

    expect(
      await repository.deleteByConfigInTimeRange(
        'a'.repeat(12),
        UnixTime(2 * UnixTime.HOUR),
        UnixTime(3 * UnixTime.HOUR),
      ),
    ).toEqual(2)
    expect(await repository.deleteByConfigIds(['b'.repeat(12)])).toEqual(1)
    expect(await repository.getAll()).toEqual([record('a', 1)])
  })
})

function record(
  configuration: 'a' | 'b',
  hour: number,
): LiquidStakingSnapshotRecord {
  return {
    // Configuration ids are 12 characters, like the column.
    configurationId: configuration.repeat(12),
    projectId: `project-${configuration}`,
    timestamp: UnixTime(hour * UnixTime.HOUR),
    blockNumber: hour,
    exchangeRate: 10n ** 18n,
    lastRequestId: 10,
    lastFinalizedRequestId: 8,
    retiredLastRequestId: 5,
    retiredLastFinalizedRequestId: 4,
    instantExitEth: null,
    instantExitFeeBps: null,
    lockTime: null,
    marketExitEth: null,
    marketExitValueEth: null,
  }
}
