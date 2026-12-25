import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'

import { describeDatabase } from '../test/database'
import { IndexerStateRepository } from './IndexerStateRepository'

describeDatabase(IndexerStateRepository.name, (db) => {
  const repository = db.indexerState

  afterEach(async () => {
    await repository.deleteAll()
  })

  describe(IndexerStateRepository.prototype.findByIndexerId.name, () => {
    it('returns undefined if no record exists', async () => {
      const indexerState = await repository.findByIndexerId('indexer')
      expect(indexerState).toEqual(undefined)
    })

    it('returns the indexer state if a record exists', async () => {
      const newRecord = {
        indexerId: 'indexer1',
        safeHeight: 12345,
        minTimestamp: UnixTime.now(),
        configHash: '0x123456',
      }
      await repository.upsert(newRecord)
      const indexerState = await repository.findByIndexerId('indexer1')
      expect(indexerState).toEqual(newRecord)
    })
  })

  describe(IndexerStateRepository.prototype.getByIndexerIds.name, () => {
    it('returns indexer matching like statement', async () => {
      const record = {
        indexerId: 'a',
        safeHeight: 12345,
        minTimestamp: UnixTime.now(),
        configHash: '0x123456',
      }
      await repository.upsert(record)
      const record2 = {
        indexerId: 'b',
        safeHeight: 12345,
        minTimestamp: UnixTime.now(),
        configHash: '0x123456',
      }
      await repository.upsert(record2)
      const record3 = {
        indexerId: 'c',
        safeHeight: 12345,
        minTimestamp: UnixTime.now(),
        configHash: '0x123456',
      }
      await repository.upsert(record3)

      const indexerState = await repository.getByIndexerIds(['a', 'b'])
      expect(indexerState).toEqual([record, record2])
    })
  })

  describe(IndexerStateRepository.prototype.upsert.name, () => {
    it('adds a new record', async () => {
      const empty = await repository.getAll()
      expect(empty).toEqual([])

      const newRecord = {
        indexerId: 'indexer1',
        safeHeight: 1,
        minTimestamp: UnixTime.now(),
        configHash: '0x123456',
      }

      await repository.upsert(newRecord)

      const result = await repository.getAll()
      expect(result).toEqual([newRecord])
    })

    it('minTimestamp is undefined', async () => {
      const record = {
        indexerId: 'indexer1',
        safeHeight: 1,
        configHash: '0x123456',
      }
      await repository.upsert(record)

      const result = await repository.getAll()

      expect(result).toEqual([{ ...record, minTimestamp: undefined }])
    })

    it('configHash is undefined', async () => {
      const record = {
        indexerId: 'indexer1',
        safeHeight: 1,
        minTimestamp: 0,
      }
      await repository.upsert(record)

      const result = await repository.getAll()

      expect(result).toEqual([{ ...record, configHash: undefined }])
    })
  })

  describe(IndexerStateRepository.prototype.updateSafeHeight.name, () => {
    it('updates the safe height of given indexer', async () => {
      const BEFORE = 12345
      const AFTER = 54321
      const record = {
        indexerId: 'indexer1',
        safeHeight: BEFORE,
        minTimestamp: UnixTime.now(),
        configHash: '0x123456',
      }
      await repository.upsert(record)

      const updated = await repository.updateSafeHeight('indexer1', AFTER)
      const indexerState = await repository.findByIndexerId('indexer1')

      expect(updated).toEqual(1)
      expect(indexerState).toEqual({ ...record, safeHeight: AFTER })
    })

    it('does not update if indexer not found', async () => {
      const BEFORE = 12345
      const AFTER = 54321
      const record = {
        indexerId: 'indexer1',
        safeHeight: BEFORE,
        minTimestamp: UnixTime.now(),
        configHash: '0x123456',
      }
      await repository.upsert(record)

      const updated = await repository.updateSafeHeight('indexer2', AFTER)
      const indexerState = await repository.findByIndexerId('indexer1')

      expect(updated).toEqual(0)
      expect(indexerState).toEqual({ ...record })
    })
  })

  // Why: the website keeps TVS sums for as long as the version is the same,
  // so a commit that does not change it leaves old numbers on the pages.
  describe(IndexerStateRepository.prototype.getVersion.name, () => {
    beforeEach(async () => {
      await repository.upsertMany(
        ['tvs::slow', 'tvs::fast', 'activity'].map((indexerId) => ({
          indexerId,
          safeHeight: 1,
        })),
      )
    })

    it('changes only when an indexer with the prefix is touched', async () => {
      const before = await repository.getVersion('tvs::')

      await repository.touch('activity')
      expect(await repository.getVersion('tvs::')).toEqual(before)

      await repository.touch('tvs::fast')
      expect(await repository.getVersion('tvs::')).not.toEqual(before)
      expect(
        (await repository.findByIndexerId('tvs::fast'))?.safeHeight,
      ).toEqual(1)
    })

    // How: the slow transaction writes first, so it has the lower id, but
    // commits second and lowers the id the fast one left. Before and after,
    // the ids add up to the same number.
    it('changes when a transaction commits after a newer one', async () => {
      let slowWrote = () => {}
      let commitSlow = () => {}
      const written = new Promise<void>((resolve) => {
        slowWrote = resolve
      })
      const released = new Promise<void>((resolve) => {
        commitSlow = resolve
      })

      const slow = db.transaction(async () => {
        await repository.touch('tvs::slow')
        slowWrote()
        await released
        await repository.touch('tvs::fast')
      })
      let before: string | undefined
      try {
        await written
        await repository.touch('tvs::fast')
        before = await repository.getVersion('tvs::')
      } finally {
        // Left open, it would block the cleanup and hide the real error
        commitSlow()
        await slow
      }

      expect(await repository.getVersion('tvs::')).not.toEqual(before)
    })

    it('returns undefined without records', async () => {
      expect(await repository.getVersion('missing')).toEqual(undefined)
    })
  })
})
