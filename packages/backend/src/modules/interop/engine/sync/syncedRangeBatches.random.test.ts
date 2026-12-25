import { AsyncLocalStorage } from 'node:async_hooks'
import type { Database } from '@l2beat/database'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect } from 'earl'
import { describeDatabase } from '../../../../test/database'
import { createMemoryDatabase } from './test/createMemoryDatabase'
import {
  CHAIN,
  createTestApp,
  type EventBlocks,
  GENESIS,
  timestampOf,
} from './test/createTestApp'

const EVENT_CHANCE = { busy: 0.3, quiet: 0.02, silent: 0 }
const CLUSTERS = Object.keys(EVENT_CHANCE)
const STEPS_BETWEEN_COMPARISONS = 20

/**
 * Why: saving a range later than its blocks were read must never let it claim a
 * block whose events are missing, whatever fails in between.
 * How: two apps take the same random steps. One saves the range with every
 * block, as before batching, and the other once per batch. After every step
 * each stored range is compared with the events that its blocks really have.
 * The first app also lets every syncer ask for resync requests itself, while the
 * second shares the question. In both, a tick must notice exactly the requests
 * that were stored before it began.
 * Every few steps both apps settle and must hold the same ranges and events.
 * A failure names its seed and step, so it can be replayed.
 */
describe('synced ranges under random failures', () => {
  for (const seed of [1, 2, 3, 4]) {
    it(`matches saving with every block, seed ${seed}`, async function () {
      this.timeout(60_000)
      const seen = await compareApps(seed, 600, createMemoryDatabase())
      // guards against a run that never reached the interesting cases
      expect(Object.keys(seen).sort()).toEqual([...STEPS, 'slowBatch'].sort())
      expect(Math.min(...Object.values(seen))).toBeGreaterThan(4)
    })
  }
})

describeDatabase('synced ranges under random failures in Postgres', (db) => {
  const clear = async () => {
    await db.interopEvent.deleteAll()
    await db.interopPluginSyncedRange.deleteAll()
    await db.interopPluginSyncState.deleteAll()
  }
  beforeEach(clear)
  afterEach(clear)

  it('matches saving with every block', async function () {
    this.timeout(60_000)
    await compareApps(5, 100, db)
  })
})

const STEPS = [
  'batch',
  'crashInBatch',
  'crashBeforeHeightSaved',
  'restart',
  'saveFails',
  'saveReplyLost',
  'eventSaveFails',
  'eventSaveReplyLost',
  'tick',
  'resync',
  'resyncDuringSave',
  'restartFromNow',
  'checkFails',
  'resyncDuringCheck',
  'requestClearedDuringCheck',
] as const
type Step = (typeof STEPS)[number]

async function compareApps(seed: number, steps: number, batchedDb: Database) {
  const random = createRandom(seed)
  const integer = (min: number, max: number) =>
    min + Math.floor(random() * (max - min + 1))
  const pick = <T>(items: readonly T[]) => items[integer(0, items.length - 1)]

  const maxBlocks = steps * 60 + 1_000
  const eventBlocks: EventBlocks = Object.fromEntries(
    Object.entries(EVENT_CHANCE).map(([cluster, chance]) => [
      cluster,
      Array.from({ length: maxBlocks }, (_, i) => i + 1).filter(
        () => random() < chance,
      ),
    ]),
  )

  const clock = install({ now: 1_000_000, toFake: ['Date'] })
  const perBlock = new Driver(createMemoryDatabase(), eventBlocks, clock, true)
  const batched = new Driver(batchedDb, eventBlocks, clock, false)
  const both = [perBlock, batched]
  const seen: Record<string, number> = {}
  let height = 0
  let newestBlock = 0 // above `height` after a crash

  const forBoth = async (run: (driver: Driver) => Promise<unknown>) => {
    const start = clock.now
    let end = start
    for (const driver of both) {
      clock.setSystemTime(start) // both live through the same time
      await run(driver)
      end = Math.max(end, clock.now)
    }
    clock.setSystemTime(end)
  }

  // A cluster without a range starts one at the next block it follows. A
  // restarted app follows only after a block and a tick, hence two blocks.
  const startRanges = async () => {
    for (let i = 0; i < 2; i++) {
      height++
      await forBoth(async (driver) => {
        await driver.batch(height, height, 1)
        await driver.tick()
      })
    }
  }

  const take = async (step: Step) => {
    const from = height + 1
    const to = height + integer(1, 50)
    newestBlock = Math.max(newestBlock, to)
    const cluster = pick(CLUSTERS)
    const blockMs = pick([1, 1, 300])
    if (blockMs * (to - from) > 2_000) {
      seen.slowBatch = (seen.slowBatch ?? 0) + 1
    }
    const batch = async (driver: Driver) => {
      await driver.batch(from, to, blockMs)
    }

    switch (step) {
      case 'batch':
        await forBoth(batch)
        height = to
        break
      case 'crashInBatch': {
        const last = integer(from, to)
        await forBoth(async (driver) => {
          await driver.unfinishedBatch(from, last, blockMs)
          driver.restart()
        })
        break
      }
      case 'crashBeforeHeightSaved':
        await forBoth(async (driver) => {
          await batch(driver)
          driver.restart()
        })
        break
      case 'restart':
        await forBoth(async (driver) => driver.restart())
        break
      case 'saveFails':
      case 'saveReplyLost': {
        const restarts = random() < 0.5
        await forBoth(async (driver) => {
          driver.onRangesSave = async (save) => {
            if (step === 'saveReplyLost') await save()
            throw new Error('Connection terminated unexpectedly')
          }
          await batch(driver)
          driver.onRangesSave = undefined
          if (restarts) driver.restart()
        })
        height = to
        break
      }
      case 'eventSaveFails':
      case 'eventSaveReplyLost': {
        const blocks = eventBlocks.busy.filter((b) => b >= from && b <= to)
        const failing = blocks.length > 0 ? pick(blocks) : undefined
        await forBoth(async (driver) => {
          driver.failingEvent =
            failing === undefined
              ? undefined
              : { block: failing, isSaved: step === 'eventSaveReplyLost' }
          await batch(driver)
          driver.failingEvent = undefined
        })
        height = to
        break
      }
      case 'tick':
        await forBoth((driver) => driver.tick())
        break
      case 'resync': {
        const resyncFrom = integer(1, Math.max(1, height))
        await forBoth((driver) => driver.requestResync(cluster, resyncFrom))
        break
      }
      case 'resyncDuringSave': {
        const resyncFrom = integer(1, Math.max(1, height))
        const resync = async (driver: Driver) => {
          await driver.requestResync(cluster, resyncFrom)
          for (let i = 0; i < 4; i++) await driver.tick()
        }
        await forBoth(async (driver) => {
          driver.onRangesSave = async (save) => {
            driver.onRangesSave = undefined
            await resync(driver)
            return await save()
          }
          await batch(driver)
          if (driver.onRangesSave) {
            driver.onRangesSave = undefined
            await resync(driver)
          }
        })
        height = to
        break
      }
      case 'restartFromNow':
        await forBoth(async (driver) => {
          await driver.requestRestartFromNow(cluster)
          for (let i = 0; i < 4; i++) await driver.tick()
        })
        await startRanges()
        break
      case 'checkFails': {
        const resyncFrom = integer(1, Math.max(1, height))
        const isRequested = random() < 0.5
        await forBoth(async (driver) => {
          if (isRequested) await driver.requestResync(cluster, resyncFrom)
          driver.onSharedCheck = async () => {
            throw new Error('db down')
          }
          await driver.tick()
          driver.onSharedCheck = undefined
        })
        break
      }
      case 'resyncDuringCheck': {
        const resyncFrom = integer(1, Math.max(1, height))
        await forBoth(async (driver) => {
          const request = () => driver.requestResync(cluster, resyncFrom)
          await driver.tickWithChangeDuringCheck(request)
          await driver.tick()
        })
        break
      }
      case 'requestClearedDuringCheck':
        await forBoth(async (driver) => {
          for (let i = 0; i < 4; i++) await driver.tick()
          // clearing a request whose wipe is done would lose data for real
          if (!driver.followingClusters().includes(cluster)) return
          await driver.requestResync(cluster, 1)
          await driver.tickWithChangeDuringCheck(() =>
            driver.clearRequest(cluster),
          )
        })
        break
    }
  }

  try {
    await startRanges()
    for (let i = 1; i <= steps; i++) {
      const step = random() < 0.4 ? 'batch' : pick(STEPS)
      seen[step] = (seen[step] ?? 0) + 1
      const where = `seed ${seed}, step ${i} (${step})`
      await take(step)
      await perBlock.checkClaims(`${where}, saving with every block`)
      await batched.checkClaims(`${where}, saving once per batch`)

      if (i % STEPS_BETWEEN_COMPARISONS === 0) {
        // the first batch may only reveal a gap, the next ones follow its repair
        const target = Math.max(newestBlock, height) + 30
        while (height < target) {
          const to = Math.min(target, height + 10)
          await forBoth(async (driver) => {
            for (let j = 0; j < 4; j++) await driver.tick()
            await driver.batch(height + 1, to, 1)
          })
          height = to
        }
        const expected = await perBlock.readStored()
        expect({ where, ...(await batched.readStored()) }).toEqual({
          where,
          ...expected,
        })
        expect(expected.ranges.map((r) => Number(r.toBlock))).toEqual(
          CLUSTERS.map(() => height),
        )
      }
    }
  } finally {
    clock.uninstall()
    batched.release()
  }
  return seen
}

/** One app with its database, and the failures it is about to run into. */
class Driver {
  onRangesSave?: (save: () => RangesSaved) => RangesSaved
  failingEvent?: { block: number; isSaved: boolean }
  onSharedCheck?: (read: () => StatesRead) => StatesRead
  release: () => void

  /** Without the injected failures. */
  private readStates!: () => StatesRead
  private app: ReturnType<typeof createTestApp>
  private blockMs = 0

  constructor(
    private readonly db: Database,
    private readonly eventBlocks: EventBlocks,
    private readonly clock: InstalledClock,
    private readonly isReference: boolean,
  ) {
    this.release = this.injectFailures()
    this.app = this.createApp()
  }

  restart() {
    this.app = this.createApp()
  }

  async batch(from: number, to: number, blockMs: number) {
    this.blockMs = blockMs
    expect(await this.app.processBatch(from, to)).toEqual(to)
  }

  async unfinishedBatch(from: number, to: number, blockMs: number) {
    this.blockMs = blockMs
    await this.app.processBlocksWithoutFinishingBatch(from, to)
  }

  /** What the timers of syncers and cleaners do every 10 s. */
  async tick() {
    const requested = await this.clustersWithRequest()
    const following = this.followingClusters()
    await this.app.runSyncers()
    const noticed = following.filter(
      (cluster) => !this.followingClusters().includes(cluster),
    )
    expect(noticed).toEqual(following.filter((c) => requested.includes(c)))
    await this.runCleaners()
  }

  /**
   * The change lands after the shared query read the table and before its reply
   * arrives. A syncer that asks for itself sees the change only at its next
   * check, or, for a cleared request, does not see the request at all.
   */
  async tickWithChangeDuringCheck(change: () => Promise<unknown>) {
    const following = this.followingClusters()
    const requestedAfter = async () => {
      await change()
      return await this.clustersWithRequest()
    }
    let requested: string[] | undefined
    this.onSharedCheck = async (read) => {
      const states = await read()
      requested ??= await requestedAfter()
      return states
    }
    if (this.isReference) requested = await requestedAfter()
    await this.app.runSyncers()
    this.onSharedCheck = undefined
    requested ??= await requestedAfter() // nobody was following

    // It may notice early, but must not act on a request that is gone.
    for (const cluster of following) {
      if (!this.followingClusters().includes(cluster)) {
        expect(requested).toInclude(cluster)
      }
    }
    await this.runCleaners()
  }

  async clearRequest(cluster: string) {
    await this.db.interopPluginSyncState.updateByPluginName(cluster, {
      resyncRequestedFrom: null,
      wipeRequired: false,
    })
  }

  followingClusters() {
    return CLUSTERS.filter((c) => this.app.syncer(c).state.name === 'following')
  }

  private async clustersWithRequest() {
    const states = await this.readStates()
    return states
      .filter((s) => s.wipeRequired || s.resyncRequestedFrom !== null)
      .map((s) => s.pluginName)
  }

  private async runCleaners() {
    for (const cluster of CLUSTERS) await this.app.cleaner(cluster).run()
  }

  async requestResync(cluster: string, fromBlock: number) {
    await this.db.interopPluginSyncState.setResyncRequestedFrom(
      cluster,
      CHAIN,
      timestampOf(fromBlock),
    )
  }

  async requestRestartFromNow(cluster: string) {
    await this.db.interopPluginSyncState.upsert({
      pluginName: cluster,
      chain: CHAIN,
      lastError: null,
      resyncRequestedFrom: null,
      wipeRequired: true,
    })
  }

  /** Every stored range must hold exactly the events of the blocks it claims. */
  async checkClaims(where: string) {
    const { ranges, events } = await this.readStored()
    const states = await this.readStates()
    for (const cluster of CLUSTERS) {
      const state = states.find((s) => s.pluginName === cluster)
      if (state?.wipeRequired || state?.resyncRequestedFrom != null) {
        continue // readers treat the range as lagging until the resync ends
      }
      const range = ranges.find((r) => r.pluginName === cluster)
      const claimed = range
        ? this.eventBlocks[cluster].filter(
            (b) => b >= range.fromBlock && b <= range.toBlock,
          )
        : []
      expect({ where, cluster, blocks: events[cluster] }).toEqual({
        where,
        cluster,
        blocks: claimed,
      })
    }
  }

  async readStored() {
    const records = await this.db.interopEvent.getAll()
    const ranges = await this.db.interopPluginSyncedRange.getAll()
    return {
      ranges: ranges.sort((a, b) => a.pluginName.localeCompare(b.pluginName)),
      events: Object.fromEntries(
        CLUSTERS.map((cluster) => [
          cluster,
          records
            .filter((record) => record.plugin === cluster)
            .map((record) => record.timestamp - GENESIS)
            .sort((a, b) => a - b),
        ]),
      ),
    }
  }

  private createApp() {
    const app = createTestApp(this.db, this.eventBlocks, () =>
      this.clock.setSystemTime(this.clock.now + this.blockMs),
    )
    if (this.isReference) {
      for (const cluster of CLUSTERS) {
        app.syncer(cluster).mayHaveResyncRequest = async () => true
        // With an error to clear, a syncer writes at every block.
        Object.defineProperty(app.syncer(cluster), 'storedErrorMayExist', {
          get: () => true,
          set: () => {},
        })
      }
    }
    return app
  }

  private injectFailures() {
    const { db } = this
    const { interopPluginSyncedRange: ranges, interopEvent: events } = db
    const { interopPluginSyncState: states } = db
    const { getAll } = states
    this.readStates = () => getAll.call(states)
    const { extendMany } = ranges
    const { insertMany } = events
    const { transaction } = db
    const current = new AsyncLocalStorage<{ replyIsLost: boolean }>()

    states.getAll = () => {
      return this.onSharedCheck
        ? this.onSharedCheck(this.readStates)
        : this.readStates()
    }
    ranges.extendMany = (extensions) => {
      const save = () => extendMany.call(ranges, extensions)
      return this.onRangesSave ? this.onRangesSave(save) : save()
    }
    events.insertMany = async (records) => {
      const failing = this.failingEvent
      const fails = records.some(
        (r) => r.plugin === 'busy' && r.timestamp - GENESIS === failing?.block,
      )
      if (failing && fails) {
        this.failingEvent = undefined
        if (!failing.isSaved) throw new Error('db down')
        const context = current.getStore()
        if (context) context.replyIsLost = true
      }
      return await insertMany.call(events, records)
    }
    db.transaction = async (run, isolationLevel) => {
      const context = { replyIsLost: false }
      const result = await transaction(
        () => current.run(context, run),
        isolationLevel,
      )
      if (context.replyIsLost) {
        throw new Error('Connection terminated unexpectedly')
      }
      return result
    }

    return () => {
      states.getAll = getAll
      ranges.extendMany = extendMany
      events.insertMany = insertMany
      db.transaction = transaction
    }
  }
}

type RangesSaved = ReturnType<
  Database['interopPluginSyncedRange']['extendMany']
>

type StatesRead = ReturnType<Database['interopPluginSyncState']['getAll']>

/** Mulberry32, so that a seed always gives the same steps. */
function createRandom(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
