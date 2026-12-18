import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import type { UnreadUopsRecord, UopsGapKey } from './UnreadUopsRepository'
import { type UopsGapRecord, UopsGapRepository } from './UopsGapRepository'

// With UnreadUopsRepository, as the days of a gap are read through its row
describeDatabase(UopsGapRepository.name, (db) => {
  const repository = db.uopsGaps

  const BASE = ProjectId('base')
  const NOW = UnixTime.toStartOf(UnixTime.now(), 'hour')
  const DAY = UnixTime.toStartOf(NOW, 'day') - 3 * UnixTime.DAY
  const KEY: UopsGapKey = {
    projectId: BASE,
    kind: 'account',
    contract: '',
    selector: '0x12345678',
  }

  afterEach(async () => {
    await db.unreadUops.deleteAll()
    await repository.deleteAll()
  })

  describe(UopsGapRepository.prototype.getSeenInRange.name, () => {
    // Why: a day's blocks are counted in many batches, each adding its own
    // count for the gap, and the report sums the days it covers.
    it('sums what the batches added on the days in the range', async () => {
      await repository.upsertMany([gap({ firstSeen: DAY - UnixTime.DAY })])
      await db.unreadUops.addMany([
        day({ timestamp: DAY - UnixTime.DAY, count: 100 }),
        day({ count: 3 }),
      ])
      await db.unreadUops.addMany([
        day({ count: 2 }),
        day({ timestamp: DAY + UnixTime.DAY, count: 1 }),
        day({ timestamp: DAY + 2 * UnixTime.DAY, count: 100 }),
      ])

      const result = await repository.getSeenInRange(
        DAY,
        DAY + 2 * UnixTime.DAY,
      )

      expect(result).toEqual([
        {
          ...KEY,
          firstSeen: DAY - UnixTime.DAY,
          exampleTxHash: '0xa',
          exampleBlockNumber: 1,
          exampleAccount: '0xaccount',
          count: 6,
          missed: 0,
          lastSeen: DAY + UnixTime.DAY,
        },
      ])
    })

    it('keeps two contracts that share a method apart', async () => {
      const one = { kind: 'contract' as const, contract: '0x1' }
      const two = { kind: 'contract' as const, contract: '0x2' }
      await repository.upsertMany([gap(one), gap(two)])
      await db.unreadUops.addMany([
        day({ ...one, count: 1, missed: 4 }),
        day({ ...two, count: 2, missed: 7 }),
      ])
      await db.unreadUops.addMany([day({ ...one, count: 1, missed: 2 })])

      const result = await repository.getSeenInRange(DAY, DAY + UnixTime.DAY)

      expect(
        result
          .map((r) => [r.contract, r.count, r.missed])
          .sort((a, b) => String(a[0]).localeCompare(String(b[0]))),
      ).toEqual([
        ['0x1', 2, 6],
        ['0x2', 2, 7],
      ])
    })
  })

  describe(UopsGapRepository.prototype.upsertMany.name, () => {
    // Why: whether a gap is fixed is read from its example, so the example
    // has to be a call from after the last change to the rules.
    it('replaces the example by a newer one and keeps the first day', async () => {
      await repository.upsertMany([gap({ exampleTxHash: '0xa' })])

      await repository.upsertMany([
        gap({
          firstSeen: DAY + UnixTime.DAY,
          exampleTxHash: '0xb',
          exampleBlockNumber: 2,
          exampleCalldata: '0xbb',
        }),
      ])

      expect(await repository.getExamples([KEY])).toEqual([
        {
          ...KEY,
          txHash: '0xb',
          blockNumber: 2,
          account: '0xaccount',
          calldata: '0xbb',
        },
      ])
      await db.unreadUops.addMany([day({})])
      const [seen] = await repository.getSeenInRange(DAY, DAY + UnixTime.DAY)
      expect(seen?.firstSeen).toEqual(DAY)
    })

    // Why: an example too long to keep has no calldata, and a rule is
    // drafted from calldata.
    it('keeps an example with calldata when the newer one has none', async () => {
      await repository.upsertMany([gap({ exampleTxHash: '0xa' })])

      await repository.upsertMany([
        gap({ exampleTxHash: '0xb', exampleCalldata: null }),
      ])

      expect((await repository.getExamples([KEY]))[0]?.txHash).toEqual('0xa')
    })

    // Why: the indexer writes the example on every batch, and must not
    // make a gap Discord was told about new again.
    it('leaves the alert of a stored gap as it is', async () => {
      await repository.upsertMany([gap({})])
      await repository.claimAlerts([KEY], NOW, NOW - UnixTime.HOUR)
      await repository.markAlertsSent([KEY], NOW, NOW)

      await repository.upsertMany([gap({ exampleTxHash: '0xb' })])

      expect(
        await repository.claimAlerts(
          [KEY],
          NOW + UnixTime.DAY,
          NOW + UnixTime.DAY,
        ),
      ).toEqual([])
    })
  })

  describe(UopsGapRepository.prototype.forgetCalldataFrom.name, () => {
    // Why: a gap counts as fixed when a rule reads its example, and a call
    // from a block that was replaced may be unlike the ones left in the chain.
    it("forgets only the project's examples from the block on", async () => {
      const older: UopsGapKey = { ...KEY, selector: '0xaaaaaaaa' }
      const ink: UopsGapKey = { ...KEY, projectId: ProjectId('ink') }
      await repository.upsertMany([
        gap({ exampleBlockNumber: 20 }),
        gap({ ...older, exampleBlockNumber: 19 }),
        gap({ ...ink, exampleBlockNumber: 20 }),
      ])

      expect(await repository.forgetCalldataFrom(BASE, 20)).toEqual(1)

      const examples = await repository.getExamples([KEY, older, ink])
      expect(
        examples.map((e) => [e.projectId, e.selector, e.calldata]).sort(),
      ).toEqual([
        ['base', '0x12345678', null],
        ['base', '0xaaaaaaaa', '0x12345678'],
        ['ink', '0x12345678', '0x12345678'],
      ])
    })
  })

  describe(UopsGapRepository.prototype.claimAlerts.name, () => {
    // Why: two backends on two connections each read the gap as not told
    // and both posted it to Discord.
    it('gives a gap to one of the callers asking at once', async () => {
      const other: UopsGapKey = { ...KEY, selector: '0xaaaaaaaa' }
      await repository.upsertMany([gap({}), gap(other)])

      const claims = await Promise.all(
        Array.from({ length: 8 }, () =>
          repository.claimAlerts([KEY, other], NOW, NOW - UnixTime.HOUR),
        ),
      )

      const claimed = claims.flat().map((key) => key.selector)
      expect(claimed.sort()).toEqual(['0x12345678', '0xaaaaaaaa'])
    })

    // Why: a backend that stops between claiming and sending would
    // otherwise keep the gap from ever being told.
    it('gives a claim again once it is abandoned, unless it was sent', async () => {
      const sent: UopsGapKey = { ...KEY, selector: '0xaaaaaaaa' }
      await repository.upsertMany([gap({}), gap(sent)])
      await repository.claimAlerts([KEY, sent], NOW, NOW - UnixTime.HOUR)
      await repository.markAlertsSent([sent], NOW, NOW)

      expect(
        await repository.claimAlerts([KEY, sent], NOW + 60, NOW - 1),
      ).toEqual([])
      expect(
        await repository.claimAlerts([KEY, sent], NOW + UnixTime.HOUR, NOW + 1),
      ).toEqual([KEY])
    })
  })

  describe(UopsGapRepository.prototype.releaseAlerts.name, () => {
    // Why: a message Discord refused has to go out on the next run, not
    // after the claim grows old.
    it('lets a gap that was not sent be claimed at once', async () => {
      await repository.upsertMany([gap({})])
      await repository.claimAlerts([KEY], NOW, NOW - UnixTime.HOUR)

      await repository.releaseAlerts([KEY], NOW)

      expect(
        await repository.claimAlerts([KEY], NOW + 1, NOW - UnixTime.HOUR),
      ).toEqual([KEY])
    })

    // Why: a notifier that stalled past its claim must not undo the claim
    // of the one that took the gap over, or mark its unsent gap as sent.
    it('leaves a claim another caller has taken over', async () => {
      await repository.upsertMany([gap({})])
      await repository.claimAlerts([KEY], NOW, NOW - UnixTime.HOUR)
      const later = NOW + UnixTime.HOUR
      await repository.claimAlerts([KEY], later, later - 1)

      await repository.releaseAlerts([KEY], NOW)
      await repository.markAlertsSent([KEY], NOW, later)

      expect(await repository.claimAlerts([KEY], later + 1, NOW)).toEqual([])
      expect(await repository.claimAlerts([KEY], later + 2, later + 1)).toEqual(
        [KEY],
      )
    })
  })

  describe(UopsGapRepository.prototype.deleteUnseen.name, () => {
    // Why: the gap's days are pruned by a daily job while blocks are
    // saved. Deleting by the days left let a delete that began before a
    // sighting was committed remove the gap that sighting belongs to.
    it('deletes the gaps last seen before the day, whatever days are left', async () => {
      const gone: UopsGapKey = { ...KEY, selector: '0xaaaaaaaa' }
      await repository.upsertMany([
        gap({ lastSeen: DAY - UnixTime.DAY }),
        gap({ ...gone, lastSeen: DAY - UnixTime.DAY }),
      ])
      await db.unreadUops.addMany([day(gone)])
      await repository.upsertMany([gap({})])

      expect(await repository.deleteUnseen(DAY)).toEqual(1)
      expect(await repository.getExamples([KEY, gone])).toEqual([
        {
          ...KEY,
          txHash: '0xa',
          blockNumber: 1,
          account: '0xaccount',
          calldata: '0x12345678',
        },
      ])
    })
  })

  describe('UnreadUopsRepository.deleteByProjectFrom', () => {
    // Why: Activity counts a project's days again from one day on, and the
    // days before it and other projects are not counted again.
    it("deletes only the project's days from the day on", async () => {
      const ink = { projectId: ProjectId('ink') }
      await repository.upsertMany([gap({}), gap(ink)])
      await db.unreadUops.addMany([
        day({ count: 1 }),
        day({ timestamp: DAY + UnixTime.DAY, count: 2 }),
        day({ ...ink, timestamp: DAY + UnixTime.DAY, count: 4 }),
      ])

      await db.unreadUops.deleteByProjectFrom(BASE, DAY + UnixTime.DAY)

      const result = await repository.getSeenInRange(
        DAY,
        DAY + 2 * UnixTime.DAY,
      )
      expect(
        result.map((r) => [r.projectId, r.count]).sort() as unknown[],
      ).toEqual([
        ['base', 1],
        ['ink', 4],
      ])
    })
  })

  function day(overrides: Partial<UnreadUopsRecord>): UnreadUopsRecord {
    return { ...KEY, timestamp: DAY, count: 1, missed: 0, ...overrides }
  }

  function gap(overrides: Partial<UopsGapRecord>): UopsGapRecord {
    return {
      ...KEY,
      firstSeen: DAY,
      lastSeen: DAY,
      exampleTxHash: '0xa',
      exampleBlockNumber: 1,
      exampleAccount: '0xaccount',
      exampleCalldata: '0x12345678',
      ...overrides,
    }
  }
})
