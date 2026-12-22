import type { Logger } from '@l2beat/backend-tools'

/** A run counts as stuck after this long, or 10 intervals if that is longer */
const MIN_STUCK_AFTER_MS = 30 * 60_000

export abstract class TimeLoop {
  private running = false
  private runStartTime = 0
  private nextStuckWarningAt = 0
  private started = false
  private intervalHandle: ReturnType<typeof setInterval> | undefined

  protected abstract logger: Logger

  constructor(
    private options: {
      intervalMs: number
      /** Only tests set it. A run this long is reported as stuck */
      stuckAfterMs?: number
    },
  ) {}

  start() {
    if (this.started) {
      return
    }
    this.started = true
    this.logger.info('Started', { intervalMs: this.options.intervalMs })

    return this.startLoop()
  }

  pause() {
    if (!this.intervalHandle) {
      return
    }
    clearInterval(this.intervalHandle)
    this.intervalHandle = undefined
    this.logger.info('Paused')
  }

  unpause() {
    if (!this.started || this.intervalHandle) {
      return
    }
    this.logger.info('Unpaused')
    return this.startLoop()
  }

  protected async loopBody() {
    if (this.running) {
      this.warnIfStuck()
      return
    }
    this.running = true
    this.runStartTime = Date.now()
    this.nextStuckWarningAt = this.runStartTime + this.stuckAfterMs()
    this.logger.debug('Run started')
    try {
      await this.run()
    } catch (e) {
      this.logger.error('Run failed', e)
    }
    const durationMs = Date.now() - this.runStartTime
    this.logger.debug('Run ended', { durationMs })
    this.running = false
  }

  /**
   * A run that never returns blocks every later one and logs nothing, so the
   * loop looks healthy while its data goes stale. Repeats as long as the run
   * goes on, for the alert on it to stay active.
   */
  private warnIfStuck() {
    const now = Date.now()
    if (now < this.nextStuckWarningAt) {
      return
    }
    this.nextStuckWarningAt = now + this.stuckAfterMs()
    this.logger.warn('Run still going', {
      durationMs: now - this.runStartTime,
      intervalMs: this.options.intervalMs,
    })
  }

  private stuckAfterMs() {
    return (
      this.options.stuckAfterMs ??
      Math.max(MIN_STUCK_AFTER_MS, 10 * this.options.intervalMs)
    )
  }

  private startLoop() {
    void this.loopBody()
    this.intervalHandle = setInterval(
      () => this.loopBody(),
      this.options.intervalMs,
    )
    return this.intervalHandle
  }

  abstract run(): Promise<void>
}
