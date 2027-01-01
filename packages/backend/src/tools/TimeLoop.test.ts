import { Logger } from '@l2beat/backend-tools'
import { assert } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { TimeLoop } from './TimeLoop'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

class TestTimeLoop extends TimeLoop {
  private fn: () => Promise<string>
  protected logger: Logger

  constructor(
    fn: () => Promise<string>,
    logger: Logger,
    stuckAfterMs?: number,
  ) {
    super({ intervalMs: 1, stuckAfterMs })
    this.fn = fn
    this.logger = logger
  }

  async run() {
    await this.fn()
  }

  override loopBody(): Promise<void> {
    return super.loopBody()
  }
}

describe(TimeLoop.name, () => {
  describe(TimeLoop.prototype.start.name, () => {
    it('executes and sets interval', async () => {
      const fn = mockFn().resolvesTo('')

      const timeLoop = new TestTimeLoop(fn, Logger.SILENT)

      const intervalHandle = timeLoop.start()
      assert(intervalHandle)

      await wait(10)
      clearInterval(intervalHandle)

      expect(fn.calls.length).toBeGreaterThan(1)
    })

    it('returns undefined if already started', async () => {
      const fn = mockFn().resolvesTo('')

      const timeLoop = new TestTimeLoop(fn, Logger.SILENT)

      const intervalHandle = timeLoop.start()
      const secondIntervalHandle = timeLoop.start()
      clearInterval(intervalHandle)

      expect(secondIntervalHandle).toEqual(undefined)
    })
  })

  describe(TestTimeLoop.prototype.loopBody.name, () => {
    it('skips execution when already running (prevents concurrent runs)', async () => {
      const fn = mockFn().resolvesTo('')

      const timeLoop = new TestTimeLoop(fn, Logger.SILENT)

      await Promise.all([timeLoop.loopBody(), timeLoop.loopBody()])

      expect(fn).toHaveBeenCalledTimes(1)
    })

    it('clears running flag after finish', async () => {
      const fn = mockFn().resolvesTo('')

      const timeLoop = new TestTimeLoop(fn, Logger.SILENT)

      await timeLoop.loopBody()
      await timeLoop.loopBody()

      expect(fn).toHaveBeenCalledTimes(2)
    })

    it('logs a named error when run throws', async () => {
      const error = new Error('boom')
      const errorFn = mockFn().returns(undefined)
      const logger = mockObject<Logger>({
        error: errorFn,
        debug: mockFn().returns(undefined),
      })

      const timeLoop = new TestTimeLoop(mockFn().rejectsWith(error), logger)

      await timeLoop.loopBody()

      expect(errorFn).toHaveBeenCalledWith('Run failed', error)
    })
  })

  // The run never returns, as a hung RPC call would leave it. Later ticks
  // are called by hand, at times on both sides of the 20 ms threshold.
  describe('a run that never returns', () => {
    it('is reported once it lasts too long, and again while it goes on', async () => {
      const warn = mockFn().returns(undefined)
      const logger = mockObject<Logger>({
        warn,
        debug: mockFn().returns(undefined),
      })
      const timeLoop = new TestTimeLoop(() => new Promise(() => {}), logger, 20)

      void timeLoop.loopBody()
      await timeLoop.loopBody()
      expect(warn).not.toHaveBeenCalled()

      await wait(30)
      await timeLoop.loopBody()
      await timeLoop.loopBody()
      expect(warn).toHaveBeenCalledTimes(1)
      expect(warn).toHaveBeenCalledWith('Run still going', {
        durationMs: expect.a(Number),
        intervalMs: 1,
      })

      await wait(30)
      await timeLoop.loopBody()
      expect(warn).toHaveBeenCalledTimes(2)
    })
  })

  describe(TimeLoop.prototype.pause.name, () => {
    it('stops interval ticks when paused', async () => {
      const fn = mockFn().resolvesTo('')

      const timeLoop = new TestTimeLoop(fn, Logger.SILENT)
      timeLoop.start()

      await wait(10)
      timeLoop.pause()

      await wait(5)
      const callsAfterPause = fn.calls.length

      await wait(10)
      expect(fn.calls.length).toEqual(callsAfterPause)
    })
  })

  describe(TimeLoop.prototype.unpause.name, () => {
    it('restarts interval ticks when unpaused', async () => {
      const fn = mockFn().resolvesTo('')

      const timeLoop = new TestTimeLoop(fn, Logger.SILENT)
      timeLoop.start()

      await wait(10)
      timeLoop.pause()

      await wait(5)
      const callsAfterPause = fn.calls.length

      timeLoop.unpause()

      await wait(10)
      timeLoop.pause()

      expect(fn.calls.length).toBeGreaterThan(callsAfterPause)
    })
  })
})
