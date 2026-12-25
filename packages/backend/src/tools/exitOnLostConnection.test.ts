import type { Logger } from '@l2beat/backend-tools'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect, mockFn, mockObject } from 'earl'
import { exitOnLostConnection, LOG_FLUSH_MS } from './exitOnLostConnection'

describe(exitOnLostConnection.name, () => {
  let clock: InstalledClock
  beforeEach(() => {
    clock = install()
  })
  afterEach(() => {
    clock.uninstall()
  })

  // Why: a backend that outlives a long database outage keeps running with dead
  // root indexers, and an exit without a log line hides the reason. How: two
  // connections lost at once, a mocked exit and fake timers.
  it('logs every lost connection, then exits once', () => {
    const calls: string[] = []
    const logger = mockObject<Logger>({
      warn: mockFn((message) => void calls.push(String(message))),
      flush: () => void calls.push('flush'),
    })
    const handle = exitOnLostConnection(logger, (code) =>
      calls.push(`exit ${code}`),
    )
    const event = {
      error: new Error('Connection terminated unexpectedly'),
      inUse: false,
      ageMs: 2,
      idleMs: 1,
      poolTotalCount: 0,
      poolIdleCount: 0,
    }

    handle(event)
    handle(event)
    clock.tick(LOG_FLUSH_MS)

    expect(calls).toEqual([
      'Idle database connection closed',
      'Exiting, so that a restart resumes all jobs',
      'flush',
      'Idle database connection closed',
      'flush',
      'exit 1',
    ])
  })
})
