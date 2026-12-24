import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeTokenDatabase } from '../test/tokenDatabase'
import { TokenIngestionQueueRepository } from './TokenIngestionQueueRepository'

describeTokenDatabase(TokenIngestionQueueRepository.name, (db) => {
  const repository = db.tokenIngestionQueue

  afterEach(async () => {
    await repository.deleteAll()
  })

  describe(TokenIngestionQueueRepository.prototype.enqueue.name, () => {
    it('inserts a pending entry and normalizes address casing', async () => {
      await repository.enqueue({ chain: 'ethereum', address: '0xABC' })

      const all = await repository.getAll()
      expect(all).toHaveLength(1)
      expect(all[0]!).toHaveSubset({
        chain: 'ethereum',
        address: '0xabc',
        state: 'pending',
        message: null,
      })
    })

    it('can insert a staged entry', async () => {
      await repository.enqueue(
        { chain: 'ethereum', address: '0xABC' },
        'staged',
      )

      const all = await repository.getAll()
      expect(all).toHaveLength(1)
      expect(all[0]!).toHaveSubset({
        chain: 'ethereum',
        address: '0xabc',
        state: 'staged',
        message: null,
      })
    })

    it('does not change an existing entry', async () => {
      const address = { chain: 'ethereum', address: '0xabc' }
      await repository.enqueue(address)
      await repository.markConflict(address, 'stored abstract token disagrees')

      await repository.enqueue(address)

      const all = await repository.getAll()
      expect(all).toHaveLength(1)
      expect(all[0]!).toHaveSubset({
        ...address,
        state: 'conflict',
        message: 'stored abstract token disagrees',
      })
    })
  })

  describe(TokenIngestionQueueRepository.prototype.find.name, () => {
    it('finds an entry regardless of address casing', async () => {
      await repository.enqueue({ chain: 'ethereum', address: '0xabc' })
      await repository.markConflict(
        { chain: 'ethereum', address: '0xabc' },
        'symbol mismatch',
      )

      const entry = await repository.find({
        chain: 'ethereum',
        address: '0xABC',
      })

      expect(entry!).toHaveSubset({
        chain: 'ethereum',
        address: '0xabc',
        state: 'conflict',
        message: 'symbol mismatch',
      })
    })

    it('returns undefined for an address that is not queued', async () => {
      await repository.enqueue({ chain: 'ethereum', address: '0xabc' })

      const entry = await repository.find({ chain: 'base', address: '0xabc' })

      expect(entry).toEqual(undefined)
    })
  })

  describe(TokenIngestionQueueRepository.prototype.findNextPending.name, () => {
    it('returns the oldest pending entry', async () => {
      const first = { chain: 'ethereum', address: '0x111' }
      const second = { chain: 'arbitrum', address: '0x222' }
      await repository.enqueue(first, 'staged')
      await repository.enqueue(second)
      await repository.markConflict(first, 'needs review')

      const next = await repository.findNextPending()

      expect(next!).toHaveSubset({
        ...second,
        state: 'pending',
        message: null,
      })
    })
  })

  describe(TokenIngestionQueueRepository.prototype.countPending.name, () => {
    it('counts only pending entries', async () => {
      const pending = { chain: 'ethereum', address: '0x111' }
      const staged = { chain: 'arbitrum', address: '0x222' }
      const conflict = { chain: 'base', address: '0x333' }
      await repository.enqueue(pending)
      await repository.enqueue(staged, 'staged')
      await repository.enqueue(conflict)
      await repository.markConflict(conflict, 'needs review')

      expect(await repository.countPending()).toEqual(1)
    })
  })

  describe(TokenIngestionQueueRepository.prototype.getStateSummary.name, () => {
    // Two entries share a state, so the count and the oldest time are both
    // taken over a group and not from a single row.
    it('counts entries per state with the oldest time in it', async () => {
      const before = UnixTime.now()
      await repository.enqueue({ chain: 'ethereum', address: '0x111' })
      await repository.enqueue({ chain: 'base', address: '0x222' })
      await repository.enqueue(
        { chain: 'arbitrum', address: '0x333' },
        'staged',
      )

      const summary = await repository.getStateSummary()

      expect(
        summary.map(({ state, count }) => ({ state, count })),
      ).toEqualUnsorted([
        { state: 'pending', count: 2 },
        { state: 'staged', count: 1 },
      ])
      for (const { oldestUpdatedAt } of summary) {
        expect(oldestUpdatedAt).toBeGreaterThanOrEqual(before)
      }
    })
  })

  describe(TokenIngestionQueueRepository.prototype.getByStates.name, () => {
    it('filters entries by state', async () => {
      const pending = { chain: 'ethereum', address: '0x111' }
      const conflict = { chain: 'arbitrum', address: '0x222' }
      const error = { chain: 'base', address: '0x333' }
      await repository.enqueue(pending)
      await repository.enqueue(conflict)
      await repository.enqueue(error)
      await repository.markConflict(conflict, 'abstract token mismatch')
      await repository.markError(error, 'RPC failed')

      const entries = await repository.getByStates(['conflict', 'error'])

      expect(entries).toHaveLength(2)
      expect(
        entries.map(({ chain, address, state, message }) => ({
          chain,
          address,
          state,
          message,
        })),
      ).toEqualUnsorted([
        {
          ...conflict,
          state: 'conflict',
          message: 'abstract token mismatch',
        },
        { ...error, state: 'error', message: 'RPC failed' },
      ])
    })

    it('escapes NUL bytes in messages before writing them', async () => {
      const address = { chain: 'ethereum', address: '0x111' }
      await repository.enqueue(address)

      await repository.markError(address, 'RPC returned U\0SDC')

      const entries = await repository.getByStates(['error'])
      expect(entries[0]?.message).toEqual('RPC returned U\\0SDC')
    })
  })

  describe(TokenIngestionQueueRepository.prototype.getPage.name, () => {
    it('returns one page with the total count', async () => {
      await repository.enqueue({ chain: 'ethereum', address: '0x111' })
      await repository.enqueue({ chain: 'arbitrum', address: '0x222' })
      await repository.enqueue({ chain: 'base', address: '0x333' })

      const page = await repository.getPage({ offset: 1, limit: 1 })

      expect(page.totalCount).toEqual(3)
      expect(page.entries).toHaveLength(1)
      expect(page.entries[0]!).toHaveSubset({
        chain: 'base',
        address: '0x333',
      })
    })

    it('filters by chains in both entries and total count', async () => {
      await repository.enqueue({ chain: 'ethereum', address: '0x111' })
      await repository.enqueue({ chain: 'ethereum', address: '0x222' })
      await repository.enqueue({ chain: 'arbitrum', address: '0x333' })
      await repository.enqueue({ chain: 'base', address: '0x444' })

      const page = await repository.getPage({
        offset: 0,
        limit: 100,
        chains: ['ethereum', 'arbitrum'],
      })

      expect(page.totalCount).toEqual(3)
      expect(page.entries.map((e) => e.address)).toEqual([
        '0x333',
        '0x111',
        '0x222',
      ])
    })
  })

  describe(TokenIngestionQueueRepository.prototype.retry.name, () => {
    it('moves conflict and error entries back to pending', async () => {
      const conflict = { chain: 'ethereum', address: '0x111' }
      const error = { chain: 'arbitrum', address: '0x222' }
      await repository.enqueue(conflict)
      await repository.enqueue(error)
      await repository.markConflict(conflict, 'abstract token mismatch')
      await repository.markError(error, 'RPC failed')

      expect(await repository.retry(conflict)).toEqual(1)
      expect(await repository.retry(error)).toEqual(1)

      const entries = await repository.getAll()
      expect(
        entries.map(({ chain, address, state, message }) => ({
          chain,
          address,
          state,
          message,
        })),
      ).toEqualUnsorted([
        { ...conflict, state: 'pending', message: null },
        { ...error, state: 'pending', message: null },
      ])
    })

    it('does not touch already pending entries', async () => {
      const address = { chain: 'ethereum', address: '0x111' }
      await repository.enqueue(address)

      expect(await repository.retry(address)).toEqual(0)
    })
  })

  describe(TokenIngestionQueueRepository.prototype.approve.name, () => {
    it('moves staged entries to pending', async () => {
      const address = { chain: 'ethereum', address: '0x111' }
      await repository.enqueue(address, 'staged')

      expect(await repository.approve(address)).toEqual(1)

      const entries = await repository.getAll()
      expect(entries).toHaveLength(1)
      expect(entries[0]!).toHaveSubset({
        ...address,
        state: 'pending',
        message: null,
      })
    })

    it('does not touch non-staged entries', async () => {
      const address = { chain: 'ethereum', address: '0x111' }
      await repository.enqueue(address)

      expect(await repository.approve(address)).toEqual(0)
    })
  })

  describe(TokenIngestionQueueRepository.prototype.remove.name, () => {
    it('deletes an entry', async () => {
      const address = { chain: 'ethereum', address: '0x111' }
      await repository.enqueue(address)

      expect(await repository.remove(address)).toEqual(1)
      expect(await repository.getAll()).toEqual([])
    })
  })
})
