import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import {
  type InteropPluginSyncedRangeRecord,
  InteropPluginSyncedRangeRepository,
} from './InteropPluginSyncedRangeRepository'

describeDatabase(InteropPluginSyncedRangeRepository.name, (db) => {
  const repository = db.interopPluginSyncedRange

  afterEach(async () => {
    await repository.deleteAll()
  })

  describe(InteropPluginSyncedRangeRepository.prototype.upsert.name, () => {
    it('inserts new record', async () => {
      const record = range({ pluginName: 'plugin-a', chain: 'ethereum' })

      await repository.upsert(record)

      const all = await repository.getAll()
      expect(all).toEqual([record])
    })

    it('updates record for the same plugin and chain', async () => {
      const record = range({
        pluginName: 'plugin-a',
        chain: 'ethereum',
        fromBlock: 1n,
        fromTimestamp: UnixTime(100),
        toBlock: 2n,
        toTimestamp: UnixTime(200),
      })
      await repository.upsert(record)

      const updated = range({
        pluginName: 'plugin-a',
        chain: 'ethereum',
        fromBlock: 10n,
        fromTimestamp: UnixTime(1000),
        toBlock: 20n,
        toTimestamp: UnixTime(2000),
      })
      await repository.upsert(updated)

      const all = await repository.getAll()
      expect(all).toEqual([updated])
    })
  })

  describe(InteropPluginSyncedRangeRepository.prototype.extendMany.name, () => {
    const extension = {
      chain: 'ethereum',
      afterBlock: 10n,
      toBlock: 20n,
      toTimestamp: UnixTime(2000),
    }

    // Why: blocks are claimed as synced only if the stored range reaches the
    // first of them. How: one row per position of its end around 10..20.
    it('extends only ranges that end within the given blocks', async () => {
      const ends = { gap: 9n, start: 10n, inside: 15n, end: 20n, further: 21n }
      const rows = Object.entries(ends).map(([pluginName, toBlock]) =>
        range({ pluginName, chain: 'ethereum', toBlock }),
      )
      for (const row of rows) {
        await repository.upsert(row)
      }

      const extended = await repository.extendMany(
        rows.map(({ pluginName }) => ({ pluginName, ...extension })),
      )

      const names = ['start', 'inside', 'end']
      expect(extended).toEqualUnsorted(
        names.map((pluginName) => ({ pluginName, chain: 'ethereum' })),
      )
      expect(await repository.getAll()).toEqualUnsorted(
        rows.map((row) =>
          names.includes(row.pluginName)
            ? { ...row, toBlock: 20n, toTimestamp: UnixTime(2000) }
            : row,
        ),
      )
    })

    // Why: a wipe deletes ranges, and a late extension must not bring them back.
    it('does not create ranges or touch other chains', async () => {
      const other = range({ pluginName: 'a', chain: 'arbitrum', toBlock: 10n })
      await repository.upsert(other)

      const extended = await repository.extendMany([
        { pluginName: 'a', ...extension },
      ])

      expect(extended).toEqual([])
      expect(await repository.getAll()).toEqual([other])
    })

    it('does nothing for an empty list', async () => {
      expect(await repository.extendMany([])).toEqual([])
    })
  })

  describe(
    InteropPluginSyncedRangeRepository.prototype.deleteByPluginName.name,
    () => {
      it('deletes only ranges for the given plugin', async () => {
        const a1 = range({ pluginName: 'plugin-a', chain: 'ethereum' })
        const a2 = range({ pluginName: 'plugin-a', chain: 'arbitrum' })
        const b1 = range({ pluginName: 'plugin-b', chain: 'ethereum' })
        await repository.upsert(a1)
        await repository.upsert(a2)
        await repository.upsert(b1)

        const deleted = await repository.deleteByPluginName('plugin-a')
        expect(deleted).toEqual(2)

        const all = await repository.getAll()
        expect(all).toEqual([b1])
      })
    },
  )

  describe(
    InteropPluginSyncedRangeRepository.prototype.deleteByPluginNameAndChain
      .name,
    () => {
      it('deletes only the specific range', async () => {
        const a1 = range({ pluginName: 'plugin-a', chain: 'ethereum' })
        const a2 = range({ pluginName: 'plugin-a', chain: 'arbitrum' })
        await repository.upsert(a1)
        await repository.upsert(a2)

        const deleted = await repository.deleteByPluginNameAndChain(
          'plugin-a',
          'ethereum',
        )
        expect(deleted).toEqual(1)

        const all = await repository.getAll()
        expect(all).toEqual([a2])
      })
    },
  )

  describe(InteropPluginSyncedRangeRepository.prototype.getAll.name, () => {
    it('returns all records', async () => {
      const a1 = range({ pluginName: 'plugin-a', chain: 'ethereum' })
      const a2 = range({ pluginName: 'plugin-a', chain: 'arbitrum' })
      const b1 = range({ pluginName: 'plugin-b', chain: 'ethereum' })

      await repository.upsert(a1)
      await repository.upsert(a2)
      await repository.upsert(b1)

      const all = await repository.getAll()
      expect(all).toEqualUnsorted([a1, a2, b1])
    })
  })

  describe(
    InteropPluginSyncedRangeRepository.prototype.findByPluginNameAndChain.name,
    () => {
      it('returns the matching range', async () => {
        const a1 = range({ pluginName: 'plugin-a', chain: 'ethereum' })
        const a2 = range({ pluginName: 'plugin-a', chain: 'arbitrum' })
        const b1 = range({ pluginName: 'plugin-b', chain: 'ethereum' })
        await repository.upsert(a1)
        await repository.upsert(a2)
        await repository.upsert(b1)

        const found = await repository.findByPluginNameAndChain(
          'plugin-a',
          'arbitrum',
        )
        expect(found).toEqual(a2)
      })

      it('returns undefined when no matching range exists', async () => {
        await repository.upsert(
          range({ pluginName: 'plugin-a', chain: 'ethereum' }),
        )

        const found = await repository.findByPluginNameAndChain(
          'plugin-a',
          'arbitrum',
        )
        expect(found).toEqual(undefined)
      })
    },
  )

  describe(
    InteropPluginSyncedRangeRepository.prototype.updateByPluginNameAndChain
      .name,
    () => {
      it('updates record and returns number of affected rows', async () => {
        const record = range({
          pluginName: 'plugin-a',
          chain: 'ethereum',
          fromBlock: 1n,
          fromTimestamp: UnixTime(100),
          toBlock: 2n,
          toTimestamp: UnixTime(200),
        })
        await repository.upsert(record)

        const updated = await repository.updateByPluginNameAndChain(
          'plugin-a',
          'ethereum',
          {
            fromBlock: 10n,
            fromTimestamp: UnixTime(1000),
            toBlock: 20n,
            toTimestamp: UnixTime(2000),
          },
        )

        expect(updated).toEqual(1)

        const stored = await repository.findByPluginNameAndChain(
          'plugin-a',
          'ethereum',
        )
        expect(stored).toEqual({
          ...record,
          fromBlock: 10n,
          fromTimestamp: UnixTime(1000),
          toBlock: 20n,
          toTimestamp: UnixTime(2000),
        })
      })

      it('returns 0 when no matching range exists', async () => {
        const updated = await repository.updateByPluginNameAndChain(
          'plugin-a',
          'ethereum',
          {
            fromBlock: 10n,
          },
        )

        expect(updated).toEqual(0)
      })
    },
  )

  describe(InteropPluginSyncedRangeRepository.prototype.deleteAll.name, () => {
    it('deletes all records', async () => {
      await repository.upsert(range({ pluginName: 'plugin-a', chain: 'op' }))
      await repository.upsert(
        range({ pluginName: 'plugin-b', chain: 'arbitrum' }),
      )

      const deleted = await repository.deleteAll()
      expect(deleted).toEqual(2)

      const all = await repository.getAll()
      expect(all).toEqual([])
    })
  })

  describe(
    InteropPluginSyncedRangeRepository.prototype.deleteNotInPluginNames.name,
    () => {
      it('deletes records with plugin names not in the list', async () => {
        const a1 = range({ pluginName: 'plugin-a', chain: 'ethereum' })
        const a2 = range({ pluginName: 'plugin-a', chain: 'arbitrum' })
        const b1 = range({ pluginName: 'plugin-b', chain: 'ethereum' })
        const c1 = range({ pluginName: 'plugin-c', chain: 'op' })
        await repository.upsert(a1)
        await repository.upsert(a2)
        await repository.upsert(b1)
        await repository.upsert(c1)

        const deleted = await repository.deleteNotInPluginNames([
          'plugin-a',
          'plugin-b',
        ])
        expect(deleted).toEqual(1)

        const all = await repository.getAll()
        expect(all).toEqualUnsorted([a1, a2, b1])
      })

      it('returns 0 when list is empty', async () => {
        await repository.upsert(
          range({ pluginName: 'plugin-a', chain: 'ethereum' }),
        )
        await repository.upsert(
          range({ pluginName: 'plugin-b', chain: 'arbitrum' }),
        )

        const deleted = await repository.deleteNotInPluginNames([])
        expect(deleted).toEqual(0)

        const all = await repository.getAll()
        expect(all.length).toEqual(2)
      })

      it('returns 0 when no records exist', async () => {
        const deleted = await repository.deleteNotInPluginNames(['plugin-a'])
        expect(deleted).toEqual(0)
      })

      it('returns 0 when all records match the valid list', async () => {
        const a1 = range({ pluginName: 'plugin-a', chain: 'ethereum' })
        const b1 = range({ pluginName: 'plugin-b', chain: 'arbitrum' })
        await repository.upsert(a1)
        await repository.upsert(b1)

        const deleted = await repository.deleteNotInPluginNames([
          'plugin-a',
          'plugin-b',
        ])
        expect(deleted).toEqual(0)

        const all = await repository.getAll()
        expect(all).toEqualUnsorted([a1, b1])
      })
    },
  )

  describe(
    InteropPluginSyncedRangeRepository.prototype.deleteNotInChains.name,
    () => {
      it('deletes records with chains not in the list', async () => {
        const a1 = range({ pluginName: 'plugin-a', chain: 'ethereum' })
        const a2 = range({ pluginName: 'plugin-a', chain: 'apechain' })
        const b1 = range({ pluginName: 'plugin-b', chain: 'arbitrum' })
        const b2 = range({ pluginName: 'plugin-b', chain: 'forknet' })
        await repository.upsert(a1)
        await repository.upsert(a2)
        await repository.upsert(b1)
        await repository.upsert(b2)

        const deleted = await repository.deleteNotInChains([
          'ethereum',
          'arbitrum',
        ])
        expect(deleted).toEqual(2)

        const all = await repository.getAll()
        expect(all).toEqualUnsorted([a1, b1])
      })

      it('returns 0 when list is empty', async () => {
        await repository.upsert(
          range({ pluginName: 'plugin-a', chain: 'ethereum' }),
        )

        const deleted = await repository.deleteNotInChains([])
        expect(deleted).toEqual(0)

        const all = await repository.getAll()
        expect(all.length).toEqual(1)
      })

      it('returns 0 when all records match the valid list', async () => {
        const a1 = range({ pluginName: 'plugin-a', chain: 'ethereum' })
        await repository.upsert(a1)

        const deleted = await repository.deleteNotInChains(['ethereum'])
        expect(deleted).toEqual(0)

        const all = await repository.getAll()
        expect(all).toEqual([a1])
      })
    },
  )
})

function range(
  overrides: Partial<InteropPluginSyncedRangeRecord> & {
    pluginName: string
    chain: string
  },
): InteropPluginSyncedRangeRecord {
  return {
    pluginName: overrides.pluginName,
    chain: overrides.chain,
    fromBlock: overrides.fromBlock ?? 1n,
    fromTimestamp: overrides.fromTimestamp ?? UnixTime(100),
    toBlock: overrides.toBlock ?? 2n,
    toTimestamp: overrides.toTimestamp ?? UnixTime(200),
  }
}
