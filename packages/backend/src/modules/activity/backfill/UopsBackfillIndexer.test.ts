import { Logger } from '@l2beat/backend-tools'
import type { IRpcClient } from '@l2beat/shared'
import { MULTICALL_V3 } from '@l2beat/shared/uops'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { encodeFunctionData, parseAbi, zeroAddress } from 'viem'
import { describeDatabase } from '../../../test/database'
import { IndexerService } from '../../../tools/uif/IndexerService'
import { _TEST_ONLY_resetUniqueIds } from '../../../tools/uif/ids'
import { BlockTxsCountService } from '../services/txs/BlockTxsCountService'
import type { ActivityBlockProvider } from '../services/txs/types'
import { UopsBackfillIndexer } from './UopsBackfillIndexer'
import { UopsBackfillNotifier } from './UopsBackfillNotifier'
import {
  UOPS_BACKFILLS,
  type UopsBackfillRequest,
  validateBackfill,
} from './uopsBackfills'

const projectId = ProjectId('base')
const indexerId = 'activity_block_indexer::base'
const lastDay = UnixTime.toStartOf(UnixTime.now(), 'day') - UnixTime.DAY
const firstDay = lastDay - UnixTime.DAY
const id = 'base-fix'
const range = { id, projectId, firstDay, lastDay, allowDecrease: true }
const first = UnixTime.toDays(firstDay) + 1
const activities = [firstDay, lastDay].map((timestamp, i) => ({
  projectId,
  timestamp,
  start: 10 + i * 2,
  end: 11 + i * 2,
  count: 2,
  uopsCount: 3,
}))
const hours = [firstDay, lastDay].flatMap((day) =>
  [day, day + UnixTime.HOUR].map((timestamp, i) => ({
    projectId,
    timestamp,
    count: 1,
    uopsCount: i + 1,
  })),
)

const call = {
  target: zeroAddress,
  allowFailure: false,
  callData: '0x12345678',
} as const
const threeCalls = encodeFunctionData({
  abi: parseAbi([
    'function aggregate3((address target, bool allowFailure, bytes callData)[] calls)',
  ]),
  functionName: 'aggregate3',
  args: [[call, call, call]],
})

describeDatabase(UopsBackfillIndexer.name, (db) => {
  let messages: string[]
  const limit = { queueLength: 0, effectiveCallsPerMinute: 1000000 }
  let onBlock: (n: number) => Promise<void>
  let calls: number[]
  let project: { rpc: IRpcClient; adjustCountHash: string }
  let parent: (n: number) => string
  let timestamp: (n: number) => number
  let batch: (n: number) => string | undefined
  let send: (message: string) => Promise<string>
  function runner(config = project, requests: UopsBackfillRequest[] = [range]) {
    const counter = new BlockTxsCountService(
      {
        projectId,
        provider: mockObject<ActivityBlockProvider>({
          getBlocks: async (from) => {
            await config.rpc.getBlockWithTransactions(from)
            return []
          },
        }),
        assessCount: (n) => n - 1,
      },
      Logger.SILENT,
    )
    _TEST_ONLY_resetUniqueIds()
    return new UopsBackfillIndexer(
      {
        db,
        projectId,
        ...config,
        counter,
        requests,
        parents: [],
        indexerService: new IndexerService(db),
        notifier: new UopsBackfillNotifier(db, Logger.SILENT, {
          sendMessage: (message) => send(message),
        }),
      },
      Logger.SILENT,
    )
  }
  beforeEach(async () => {
    calls = []
    batch = () => undefined
    send = async (message) => {
      messages.push(message)
      return 'message-id'
    }
    onBlock = async () => {}
    parent = (n) => String(n - 1)
    timestamp = (n) => (n < 12 ? firstDay : lastDay) + (n % 2) * UnixTime.HOUR
    limit.queueLength = 0
    limit.effectiveCallsPerMinute = 1000000
    const rpc = mockObject<IRpcClient>({
      chain: projectId,
      getRateLimit: () => ({ ...limit }),
      getBlockWithTransactions: async (number) => {
        const n = Number(number)
        calls.push(n)
        await onBlock(n)
        const tx = {
          hash: '0x1',
          value: 0n,
          from: '0xf',
          to: '0x2',
          data: '0x',
          blockNumber: n,
          type: '2',
          calls: undefined,
          blobVersionedHashes: undefined,
        }
        const data = batch(n)
        return {
          number: n,
          timestamp: timestamp(n),
          hash: String(n),
          parentHash: parent(n),
          transactions: [tx, data ? { ...tx, to: MULTICALL_V3, data } : tx],
          gasUsed: 1,
          logsBloom: '0x',
        }
      },
    })
    project = { rpc, adjustCountHash: 'adjust' }
    messages = []
    await db.activity.addMany(activities)
    await db.hourlyActivity.addMany(hours)
    await db.indexerState.upsert({ indexerId, safeHeight: 14 })
    await db.syncMetadata.setTargets('activity', [
      { id: projectId, target: lastDay, blockTarget: 14 },
    ])
    await db.syncMetadata.updateSyncedUntil(
      'activity',
      [projectId],
      lastDay,
      14,
    )
  })
  afterEach(async () => {
    await db.activity.deleteAll()
    await db.hourlyActivity.deleteAll()
    await db.indexerState.deleteAll()
    await db.syncMetadata.deleteAll()
    await db.indexerConfiguration.deleteAll()
    await db.uopsBackfillCheckpoint.deleteAll()
    _TEST_ONLY_resetUniqueIds()
    await db.notifications.deleteAll()
  })
  const cursor = async (request = id) =>
    (await db.indexerConfiguration.getAll()).find(
      (c) => JSON.parse(c.properties).id === request,
    )?.currentHeight
  async function start(requests: UopsBackfillRequest[] = [range]) {
    const worker = runner(project, requests)
    await worker.initialize()
    return worker
  }
  async function published() {
    return {
      days: await db.activity.getDailyCountsPerProject(projectId),
      hours: await db.hourlyActivity.getByProjectsAndTimeRange(
        [projectId],
        [firstDay, lastDay + UnixTime.DAY],
      ),
    }
  }
  it('automatically corrects a missed batch without changing transactions or coverage', async () => {
    batch = () => threeCalls
    const worker = await start([{ id, projectId, firstDay, lastDay }])
    const stale = { projectId, key: 'stale', nextBlock: 11, state: '{}' }
    await db.uopsBackfillCheckpoint.upsert(stale)
    expect(await worker.update(first, first + 1)).toEqual(first)
    expect(await cursor()).toEqual(first)
    expect(calls).toEqual([10, 11])
    // The checkpoint goes with the day it was for
    expect(await db.uopsBackfillCheckpoint.findByProjectId(projectId)).toEqual(
      undefined,
    )

    // Restart with the same declaration.
    const next = runner(project, [{ id, projectId, firstDay, lastDay }])
    expect((await next.initialize()).safeHeight).toEqual(first)
    await next.update(first + 1, first + 1)
    expect(
      (
        await runner(project, [
          { id, projectId, firstDay, lastDay },
        ]).initialize()
      ).safeHeight,
    ).toEqual(first + 1)
    expect(calls).toEqual([10, 11, 12, 13])
    expect(await published()).toEqual({
      days: activities.map((day) => ({ ...day, uopsCount: 6 })),
      hours: hours.map((hour) => ({ ...hour, uopsCount: 3 })),
    })
    // Coverage is of live counting only
    expect(
      await db.countedUops.getInRange(firstDay, lastDay + UnixTime.DAY),
    ).toEqual([])
    expect(messages).toEqual([])
  })

  // Why: a batch with no calls must not pull an hour below its transaction
  // count, or the whole day is skipped for good.
  it('publishes a day that holds a batch with no calls', async () => {
    const tryAggregate = (calls: number) =>
      encodeFunctionData({
        abi: parseAbi([
          'function tryAggregate(bool requireSuccess, (address target, bytes callData)[] calls)',
        ]),
        args: [
          false,
          Array.from({ length: calls }, () => ({
            target: zeroAddress,
            callData: '0x12345678' as const,
          })),
        ],
      })
    batch = (n) => tryAggregate(n === 10 ? 0 : 3)
    await (await start()).update(first, first)
    const { days, hours } = await published()
    expect(days[0].uopsCount).toEqual(4)
    expect(hours.slice(0, 2).map((h) => h.uopsCount)).toEqual([1, 3])
    expect(messages).toEqual([])
  })

  // Why: an older replica that restarts does not declare the newer requests.
  // Deleting them would fail the newer deployment's checks.
  it('keeps the requests of another deployment', async () => {
    const another = { ...range, id: 'another', firstDay: lastDay }
    const newer = await start([range, another])
    await start([range])
    expect(await cursor('another')).toEqual(null)
    await newer.update(first, first)
    await newer.update(first + 1, first + 1)
    expect(await cursor()).toEqual(first + 1)
    expect(await cursor('another')).toEqual(first + 1)
  })

  it('stops a cancelled request without touching what it published', async () => {
    await (await start()).update(first, first)
    const saved = await published()
    const older = await start()
    const newer = runner(project, [{ ...range, cancelled: true }])
    expect((await newer.initialize()).safeHeight).toEqual(first + 1)
    expect(await cursor()).toEqual(first + 1)
    // An older deployment that still declares it finds nothing left to do
    await older.update(first + 1, first + 1)
    expect(await published()).toEqual(saved)
    expect(calls).toEqual([10, 11])
  })
  it('replays an interrupted day without exposing partial data', async () => {
    const worker = await start()
    const before = await published()
    onBlock = async (n) => {
      if (n === 11) throw new Error('RPC failed')
    }
    await expect(worker.update(first, first)).toBeRejectedWith(/RPC failed/)
    expect(await published()).toEqual(before)
    expect(await cursor()).toEqual(null)
    onBlock = async () => {}
    await (await start()).update(first, first)
    expect(calls).toEqual([10, 11, 10, 11])
    expect(await cursor()).toEqual(first)
  })
  it('keeps the cursor and writes no hour if an hour changes', async () => {
    await db.hourlyActivity.updateUopsCount(projectId, firstDay, 5)
    const worker = await start()
    onBlock = async () => {
      await db.hourlyActivity.updateUopsCount(
        projectId,
        firstDay + UnixTime.HOUR,
        99,
      )
    }
    await expect(worker.update(first, first)).toBeRejectedWith(
      /Hourly activity changed/,
    )
    expect(await cursor()).toEqual(null)
    expect((await published()).days).toEqual(activities)
    expect((await published()).hours[0].uopsCount).toEqual(5)
    expect((await published()).hours[1].uopsCount).toEqual(99)
  })
  it('checks the live height before and after the recount', async () => {
    const worker = await start()
    await db.indexerState.updateSafeHeight(indexerId, 11)
    await expect(worker.update(first, first)).toBeRejectedWith(/not closed/)
    expect(calls).toEqual([])
    // Waiting for the live indexer is no failure
    expect(messages).toEqual([])
    await db.indexerState.updateSafeHeight(indexerId, 14)
    onBlock = async () => {
      await db.indexerState.updateSafeHeight(indexerId, 11)
    }
    await expect(worker.update(first, first)).toBeRejectedWith(/regressed/)
    expect(await cursor()).toEqual(null)
  })

  it('leaves a completed day alone when another replica catches up', async () => {
    const firstWorker = await start()
    const secondWorker = await start()
    await firstWorker.update(first, first)
    await db.activity.updateUopsCount(projectId, firstDay, 99)
    await secondWorker.update(first, first)
    expect((await published()).days[0].uopsCount).toEqual(99)
    expect(calls).toEqual([10, 11])
  })
  // Why: a request added during the recount can forbid a decrease. A worker
  // that does not declare it must not publish one on its behalf.
  it('publishes nothing for a day a newer deployment has a request for', async () => {
    const forbids = { ...range, id: 'additional', allowDecrease: false }
    const older = await start()
    const before = await published()
    let newer: UopsBackfillIndexer | undefined
    onBlock = async (n) => {
      if (n === 11) newer = await start([range, forbids])
    }
    await expect(older.update(first, first)).toBeRejectedWith(/does not run/)
    expect(await published()).toEqual(before)
    expect(await cursor()).toEqual(null)
    expect(await cursor('additional')).toEqual(null)
    expect(messages).toEqual([expect.includes('additional also covers it')])

    onBlock = async () => {}
    await newer?.update(first, first)
    expect(await published()).toEqual(before)
    expect(messages[1]).toMatchRegex(/decrease/)
    expect(await cursor()).toEqual(first)
    expect(await cursor('additional')).toEqual(first)
    // The older worker finds the day done and does not count it again
    calls = []
    await older.update(first, first)
    expect(calls).toEqual([])
  })
  it('rolls back the counts if the cursor cannot advance', async () => {
    const worker = await start()
    const before = await published()
    worker.updateConfigurationsCurrentHeight = async () => {
      throw new Error('cursor failed')
    }
    await expect(worker.update(first, first)).toBeRejectedWith(/cursor failed/)
    expect(await published()).toEqual(before)
    expect(await cursor()).toEqual(null)
  })
  it('rejects a stale daily snapshot', async () => {
    const worker = await start()
    onBlock = async () => {
      await db.activity.updateUopsCount(projectId, firstDay, 99)
    }
    await expect(worker.update(first, first)).toBeRejectedWith(
      /Daily activity changed/,
    )
    expect((await published()).days[0].uopsCount).toEqual(99)
    expect(await cursor()).toEqual(null)

    // Why: a skip is final, so one decided from rows that live indexing
    // has since rebuilt must not be recorded either.
    parent = () => 'wrong'
    onBlock = async () => {
      await db.activity.updateUopsCount(projectId, firstDay, 98)
    }
    await expect(worker.update(first, first)).toBeRejectedWith(
      /Daily activity changed/,
    )
    expect(await cursor()).toEqual(null)
  })
  it('skips changed hourly transaction totals and publishes the next day', async () => {
    await db.hourlyActivity.addMany([{ ...hours[0], count: 1, uopsCount: 0 }])
    const worker = await start()
    await worker.update(first, first + 1)
    await worker.update(first + 1, first + 1)
    expect((await published()).days.map((d) => d.uopsCount)).toEqual([3, 2])
    expect(messages[0]).toMatchRegex(/Hourly transaction/)
  })
  it('skips blocks outside the requested day', async () => {
    timestamp = () => lastDay
    await (await start()).update(first, first)
    expect(messages[0]).toMatchRegex(/UTC day/)
    expect((await published()).days).toEqual(activities)
  })
  it('continues a request declared with its fields in another order', async () => {
    await (await start()).update(first, first)
    const reordered = { lastDay, allowDecrease: true, projectId, firstDay, id }
    await (await start([reordered])).update(first + 1, first + 1)
    expect(await cursor()).toEqual(first + 1)
    expect(messages).toEqual([])
  })

  // Why: a newer deployment with other rules skipped a day for an
  // unexpected decrease and moved on. An older one, still running the first
  // request, then published the decrease the newer one had turned down.
  it('publishes no decrease for an older deployment once a newer one forbids it', async () => {
    const veto = { ...range, id: 'new-veto', allowDecrease: false }
    const changed = { ...project, adjustCountHash: 'changed' }
    const older = await start()

    // The newer deployment arrives while the older one recounts the day
    onBlock = async (n) => {
      if (n !== 11) return
      onBlock = async () => {}
      const newer = runner(changed, [range, veto])
      await newer.initialize()
      await expect(newer.update(first, first)).toBeRejectedWith(/does not run/)
    }
    await expect(older.update(first, first)).toBeRejectedWith(/does not run/)
    // and on a fresh try, after the newer one
    await expect(older.update(first, first)).toBeRejectedWith(/does not run/)
    expect((await published()).days[0].uopsCount).toEqual(3)
    expect(await cursor('new-veto')).toEqual(null)

    // Cancelling the first request hands its days to the newer deployment
    const cancelling = runner(changed, [{ ...range, cancelled: true }, veto])
    await cancelling.initialize()
    await cancelling.update(first, first)
    await older.update(first, first)
    expect((await published()).days[0].uopsCount).toEqual(3)
    expect(await cursor('new-veto')).toEqual(first)
  })

  // Why: a request whose rules changed is still unfinished for the older
  // deployment that runs it. If its replacement published their shared days,
  // the older deployment would recount them again under the old rules.
  it('keeps the days of a request whose rules changed until it is cancelled', async () => {
    const older = await start()
    await older.update(first, first)
    const before = await published()
    project = { ...project, adjustCountHash: 'changed' }
    const replacement = { ...range, id: 'replacement', firstDay: lastDay }
    const newer = await start([range, replacement])
    await start([range, replacement])
    expect(messages).toEqual([expect.includes('under a new ID')])

    await expect(newer.update(first + 1, first + 1)).toBeRejectedWith(
      /does not run/,
    )
    expect(await published()).toEqual(before)
    expect(await cursor('replacement')).toEqual(null)

    const cancelling = await start([{ ...range, cancelled: true }, replacement])
    await cancelling.update(first + 1, first + 1)
    expect((await published()).days[1].uopsCount).toEqual(2)
    expect(await cursor('replacement')).toEqual(first + 1)
    // The older deployment has nothing left to recount
    calls = []
    await older.update(first + 1, first + 1)
    expect(calls).toEqual([])
  })

  it('does not recreate hours pruned during the recount', async () => {
    const worker = await start()
    onBlock = async () => {
      await db.hourlyActivity.deleteAll()
    }
    await worker.update(first, first)
    expect((await published()).hours).toEqual([])
    expect((await published()).days[0].uopsCount).toEqual(2)
  })
  // Why: a skip is final, and an hour that is gone when the day is saved
  // has nothing left to be wrong about.
  it('publishes a day whose failing hour was pruned during the recount', async () => {
    await db.hourlyActivity.addMany([{ ...hours[0], count: 1, uopsCount: 0 }])
    const worker = await start()
    onBlock = async () => {
      await db.hourlyActivity.deleteAll()
    }
    await worker.update(first, first)
    expect((await published()).days[0].uopsCount).toEqual(2)
    expect(messages).toEqual([])
  })
  it('recounts overlaps once and requires all requests to allow a decrease', async () => {
    const worker = await start([
      range,
      { ...range, id: 'another', allowDecrease: false },
    ])
    const before = await published()
    await worker.update(first, first)
    expect(await published()).toEqual(before)
    expect(messages[0]).toMatchRegex(/decrease/)
    expect(calls).toEqual([10, 11])
    expect(
      (await db.indexerConfiguration.getAll()).map((c) => c.currentHeight),
    ).toEqual([first, first])
  })
  it('skips broken ancestry and continues with the next day', async () => {
    const worker = await start()
    parent = () => 'wrong'
    await worker.update(first, first + 1)
    expect(messages[0]).toMatchRegex(/parent hash/)
    expect(await cursor()).toEqual(first)
    expect((await published()).days).toEqual(activities)
  })

  // Why: a closed day without a row never gets one. Waiting for it would
  // hold up the rest of the range.
  it('skips a day the live indexer left no activity for', async () => {
    await db.activity.deleteAll()
    await db.activity.addMany([activities[1]])
    const worker = await start()
    await worker.update(first, first + 1)
    expect(messages).toEqual([expect.includes('No published activity')])
    expect(await cursor()).toEqual(first)
    await worker.update(first + 1, first + 1)
    expect((await published()).days[0].uopsCount).toEqual(2)
  })

  describe('when the webhook is down', () => {
    beforeEach(() => {
      send = async () => {
        throw new Error('Discord failed')
      }
    })

    it('still moves past a skipped day', async () => {
      parent = () => 'wrong'
      await (await start()).update(first, first)
      expect(await cursor()).toEqual(first)
    })

    it('still reports the error of the recount', async () => {
      onBlock = async () => {
        throw new Error('RPC failed')
      }
      await expect((await start()).update(first, first)).toBeRejectedWith(
        /RPC failed/,
      )
    })
  })

  it('does not report a skip that was rolled back', async () => {
    const worker = await start()
    parent = () => 'wrong'
    worker.updateConfigurationsCurrentHeight = async () => {
      throw new Error('cursor failed')
    }
    await expect(worker.update(first, first)).toBeRejectedWith(/cursor failed/)
    expect(messages).toEqual([expect.includes('failed')])
  })
})
describe('UOPS_BACKFILLS', () => {
  it('has unique IDs and bounded UTC ranges', () => {
    for (const request of UOPS_BACKFILLS) validateBackfill(request)
    expect(new Set(UOPS_BACKFILLS.map((r) => r.id)).size).toEqual(
      UOPS_BACKFILLS.length,
    )
  })
})
