import { Logger } from '@l2beat/backend-tools'
import { UnixTime } from '@l2beat/shared-pure'
import { install } from '@sinonjs/fake-timers'
import { expect } from 'earl'
import { ChildIndexer } from '../../tools/uif/indexers/ChildIndexer'
import { RootIndexer } from '../../tools/uif/indexers/RootIndexer'
import { DuneDayWait, nextDays } from './days'

describe(nextDays.name, () => {
  const day = (date: string) => UnixTime.fromDate(new Date(`${date}T00:00:00Z`))
  const firstDay = day('2026-10-01')

  it('starts after the stored days and stops at the last finished one', () => {
    // Height: the end of 2026-10-01, `to`: midday of 2026-10-04
    expect(
      nextDays(
        firstDay,
        day('2026-10-02') + 1,
        day('2026-10-04') + 12 * 3600,
        10,
      ),
    ).toEqual([day('2026-10-02'), day('2026-10-03')])
  })

  it('starts at the first day from the initial height', () => {
    expect(nextDays(firstDay, day('2026-10-02'), day('2026-10-09'), 2)).toEqual(
      [day('2026-10-01'), day('2026-10-02')],
    )
  })

  it('waits for its first day when a parent starts earlier', () => {
    // The hourly tips start a day before, and lower their children to their height
    const lowered = day('2026-09-30')
    expect(nextDays(firstDay, lowered, day('2026-10-01') + 3600)).toEqual([])
    expect(nextDays(firstDay, lowered, day('2026-10-02'))).toEqual([firstDay])
  })

  it('returns no day before one has finished', () => {
    expect(
      nextDays(firstDay, day('2026-10-02') + 1, day('2026-10-02') + 3600),
    ).toEqual([])
  })
})

describe(DuneDayWait.name, () => {
  const day = UnixTime.fromDate(new Date('2026-10-01T00:00:00Z'))
  const HOUR_MS = 60 * 60_000

  it('waits again without reading, until 6 hours after the read', async () => {
    const waits = new DuneDayWait('Not on Dune yet')
    let reads = 0
    const read = (now: number) =>
      waits.run(day, UnixTime(now), async (wait) => {
        reads++
        return wait({ day })
      })

    for (const [hours, readsSoFar] of [
      [0, 1],
      [1, 1],
      [5, 1],
      [6, 2],
    ] as const) {
      await expect(read(day + hours * UnixTime.HOUR)).toBeRejectedWith(
        'Not on Dune yet',
      )
      expect(reads).toEqual(readsSoFar)
    }
  })

  it('keeps a wait out of the failed attempts, retried hourly', async () => {
    const waits = new DuneDayWait('Not on Dune yet')
    const { retryStrategy } = waits
    // What the framework does when an update throws: it asks the attempt for its log, then counts
    const fail = async (update: () => Promise<unknown>) => {
      let attempt = -1
      await update().catch(() => {
        attempt = retryStrategy.attempts()
        retryStrategy.markAttempt()
      })
      return { attempt, retryInMs: retryStrategy.timeoutMs() }
    }
    const duneError = () => Promise.reject(new Error('Dune error'))
    const waitAt = (now: number) => () =>
      waits.run(day, UnixTime(now), async (wait) => wait({ day }))

    expect(await fail(() => waits.run(day, day, duneError))).toEqual({
      attempt: 0,
      retryInMs: 5 * 60_000,
    })
    expect(await fail(waitAt(day))).toEqual({ attempt: 0, retryInMs: HOUR_MS })
    // A failure before the read is reached, right after a wait, still counts
    expect(await fail(duneError)).toEqual({
      attempt: 1,
      retryInMs: 10 * 60_000,
    })
    expect(await fail(waitAt(day + UnixTime.HOUR))).toEqual({
      attempt: 0,
      retryInMs: HOUR_MS,
    })
  })

  it('is retried by a real indexer as it classifies each update', async () => {
    const clock = install()
    try {
      const waits = new DuneDayWait('Not on Dune yet')
      const duneError = () => Promise.reject(new Error('Dune error'))
      const wait = () => waits.run(day, day, async (wait) => wait({ day }))
      const indexer = new ScriptedIndexer(waits, [
        duneError,
        wait,
        duneError,
        wait,
      ])

      await indexer.parents[0]?.start()
      await indexer.start()
      await clock.tickAsync(3 * HOUR_MS)

      const gaps = indexer.updatedAt.slice(1).map((at, i) => {
        return at - (indexer.updatedAt[i] ?? 0)
      })
      // The waits don't count as failures: the second failure backs off as the second, not the third
      expect(gaps).toEqual([5 * 60_000, HOUR_MS, 10 * 60_000, HOUR_MS])
    } finally {
      clock.uninstall()
    }
  })

  it('reads again from a given time, whatever the gap', async () => {
    const waits = new DuneDayWait('Not on Dune yet')
    const readAgainAt = UnixTime(day + 2 * UnixTime.HOUR)
    let reads = 0
    const read = (now: number) =>
      waits
        .run(
          day,
          UnixTime(now),
          async (wait) => {
            reads++
            return wait({ day })
          },
          readAgainAt,
        )
        .catch(() => {})

    await read(day)
    await read(day + UnixTime.HOUR)
    await read(readAgainAt)
    // Past that time the 6 hour gap holds again
    await read(readAgainAt + UnixTime.HOUR)

    expect(reads).toEqual(2)
  })

  it('forgets the wait once the day is read', async () => {
    const waits = new DuneDayWait('Not on Dune yet')
    await waits.run(day, day, async (wait) => wait({ day })).catch(() => {})
    // Within the 6 hours of the wait, so a wait still kept would refuse the second read
    const later = UnixTime(day + UnixTime.HOUR)

    expect(await waits.run(day, later, async () => 1, later)).toEqual(1)
    expect(await waits.run(day, later, async () => 2)).toEqual(2)
  })
})

class OneHeightRoot extends RootIndexer {
  override initialize() {
    return Promise.resolve({ safeHeight: 1 })
  }

  override tick() {
    return Promise.resolve(1)
  }
}

/** Its updates run `script` in turn, then succeed. The framework drives the wait's retry strategy */
class ScriptedIndexer extends ChildIndexer {
  readonly updatedAt: number[] = []

  constructor(
    waits: DuneDayWait,
    private readonly script: (() => Promise<unknown>)[],
  ) {
    super(Logger.SILENT, [new OneHeightRoot(Logger.SILENT)], {
      updateRetryStrategy: waits.retryStrategy,
    })
  }

  override async update(_from: number, to: number) {
    this.updatedAt.push(Date.now())
    await this.script.shift()?.()
    return to
  }

  override initialize() {
    return Promise.resolve({ safeHeight: 0 })
  }

  override setInitialState() {
    return Promise.resolve()
  }

  override setSafeHeight() {
    return Promise.resolve()
  }

  override invalidate(targetHeight: number) {
    return Promise.resolve(targetHeight)
  }
}
