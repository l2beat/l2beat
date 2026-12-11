import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import {
  type PrivacyApprovedListUpdateRecord,
  PrivacyApprovedListUpdateRepository,
} from './PrivacyApprovedListUpdateRepository'

describeDatabase(PrivacyApprovedListUpdateRepository.name, (db) => {
  const repository = db.privacyApprovedListUpdate
  const START = UnixTime.toStartOf(UnixTime.now(), 'day')
  const CONFIG_A = 'a'.repeat(12)
  const CONFIG_B = 'b'.repeat(12)

  beforeEach(async () => {
    await repository.deleteAll()
  })

  describe(
    PrivacyApprovedListUpdateRepository.prototype.upsertMany.name,
    () => {
      it('inserts and updates records', async () => {
        const initial = update(0, { added: [leaf(1), leaf(2)], entries: 2 })
        expect(await repository.upsertMany([initial])).toEqual(1)

        const updated = {
          ...initial,
          added: [leaf(1)],
          removed: [leaf(3)],
          returned: [leaf(1)],
          entries: 1,
        }
        expect(await repository.upsertMany([updated])).toEqual(1)

        expect(await repository.getAll()).toEqual([updated])
      })

      it('keeps an update that could not be verified', async () => {
        const unavailable = update(0, { status: 'unavailable', entries: null })
        await repository.upsertMany([unavailable])

        expect(await repository.getAll()).toEqual([unavailable])
      })

      it('handles an empty array', async () => {
        expect(await repository.upsertMany([])).toEqual(0)
      })
    },
  )

  describe(
    PrivacyApprovedListUpdateRepository.prototype.getSummariesByProjectId.name,
    () => {
      it('returns the updates of the project in posting order, without added leaves', async () => {
        const first = update(0, { added: [leaf(1)], entries: 1 })
        const second = update(1, {
          added: [leaf(2)],
          removed: [leaf(1)],
          entries: 1,
        })
        await repository.upsertMany([
          second,
          first,
          update(0, { projectId: 'other', configurationId: CONFIG_B }),
        ])

        expect(await repository.getSummariesByProjectId('project')).toEqual([
          withoutAdded(first),
          withoutAdded(second),
        ])
      })

      it('orders updates of one block by their log index', async () => {
        const first = update(0, { logIndex: 1, txHash: tx(1) })
        const second = update(0, { logIndex: 2, txHash: tx(2) })
        await repository.upsertMany([second, first])

        expect(await repository.getSummariesByProjectId('project')).toEqual([
          withoutAdded(first),
          withoutAdded(second),
        ])
      })
    },
  )

  describe(
    PrivacyApprovedListUpdateRepository.prototype.getDiffsBefore.name,
    () => {
      it('returns the differences of verified lists before the timestamp', async () => {
        await repository.upsertMany([
          update(0, { added: [leaf(1), leaf(2)], entries: 2 }),
          update(1, { status: 'mismatch', entries: null }),
          update(2, { added: [leaf(3)], removed: [leaf(1)], entries: 2 }),
          // not before the timestamp
          update(3, { added: [leaf(4)], entries: 3 }),
          update(0, {
            configurationId: CONFIG_B,
            added: [leaf(9)],
            entries: 1,
          }),
        ])

        expect(await repository.getDiffsBefore(CONFIG_A, day(3))).toEqual([
          { added: [leaf(1), leaf(2)], removed: [] },
          { added: [leaf(3)], removed: [leaf(1)] },
        ])
      })
    },
  )

  describe(
    PrivacyApprovedListUpdateRepository.prototype.deleteByConfigInTimeRange
      .name,
    () => {
      it('deletes only matching configuration records in the inclusive range', async () => {
        const records = [
          update(0),
          update(1),
          update(2),
          update(1, { configurationId: CONFIG_B }),
        ]
        await repository.upsertMany(records)

        expect(
          await repository.deleteByConfigInTimeRange(CONFIG_A, day(1), day(2)),
        ).toEqual(2)

        expect(await repository.getAll()).toEqualUnsorted([
          records[0]!,
          records[3]!,
        ])
      })
    },
  )

  describe(
    PrivacyApprovedListUpdateRepository.prototype.deleteByConfigIds.name,
    () => {
      it('deletes records for the requested configurations', async () => {
        const records = [update(0), update(0, { configurationId: CONFIG_B })]
        await repository.upsertMany(records)

        expect(await repository.deleteByConfigIds([CONFIG_A])).toEqual(1)
        expect(await repository.getAll()).toEqual([records[1]!])
      })

      it('handles an empty array', async () => {
        expect(await repository.deleteByConfigIds([])).toEqual(0)
      })
    },
  )

  function day(offset: number): UnixTime {
    return UnixTime(START + offset * UnixTime.DAY)
  }

  function leaf(n: number): string {
    return `0x${n.toString(16).padStart(64, '0')}`
  }

  function tx(n: number): string {
    return `0x${n.toString(16).padStart(64, '0')}`
  }

  function update(
    dayOffset: number,
    overrides: Partial<PrivacyApprovedListUpdateRecord> = {},
  ): PrivacyApprovedListUpdateRecord {
    return {
      configurationId: CONFIG_A,
      projectId: 'project',
      chain: 'ethereum',
      timestamp: day(dayOffset),
      blockNumber: 100 + dayOffset,
      txHash: tx(dayOffset),
      logIndex: 0,
      root: leaf(1000 + dayOffset),
      cid: `bafy${dayOffset}`,
      status: 'verified',
      entries: 0,
      added: [],
      removed: [],
      returned: [],
      ...overrides,
    }
  }

  function withoutAdded({
    added: _,
    ...summary
  }: PrivacyApprovedListUpdateRecord) {
    return summary
  }
})
