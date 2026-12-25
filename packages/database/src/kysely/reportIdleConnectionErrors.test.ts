import type { Logger } from '@l2beat/backend-tools'
import FakeTimers from '@sinonjs/fake-timers'
import { expect, mockFn, mockObject } from 'earl'
import { Pool } from 'pg'
import {
  createIdleConnectionErrorLogger,
  type IdleConnectionError,
  reportIdleConnectionErrors,
} from './reportIdleConnectionErrors'

// Drives the pool's events by hand: no connection is ever opened, so the test
// needs no Postgres. The pool's counts are therefore zero.
describe(reportIdleConnectionErrors.name, () => {
  let clock: FakeTimers.InstalledClock
  beforeEach(() => {
    clock = FakeTimers.install({ now: 0, toFake: ['Date'] })
  })
  afterEach(() => {
    clock.uninstall()
  })

  it('reports how long the connection lived and sat idle', () => {
    const pool = new Pool()
    const reported: IdleConnectionError[] = []
    reportIdleConnectionErrors(pool, (event) => reported.push(event))
    const client = {}
    const error = new Error(
      'terminating connection due to idle-session timeout',
    )

    pool.emit('connect', client)
    clock.tick(5_000)
    pool.emit('release', undefined, client)
    clock.tick(3_600_000)
    pool.emit('error', error, client)

    expect(reported).toEqual([
      {
        error,
        ageMs: 3_605_000,
        idleMs: 3_600_000,
        poolTotalCount: 0,
        poolIdleCount: 0,
      },
    ])
  })

  it('keeps an idle connection error from becoming an uncaught exception', () => {
    const error = new Error('Connection terminated unexpectedly')

    // An 'error' event with no listener is thrown by EventEmitter itself.
    expect(() => new Pool().emit('error', error, {})).toThrow(error.message)

    const pool = new Pool()
    reportIdleConnectionErrors(pool, () => {})
    expect(() => pool.emit('error', error, {})).not.toThrow()
  })

  it('keeps a reporter that throws from becoming an uncaught exception', () => {
    const pool = new Pool()
    reportIdleConnectionErrors(pool, () => {
      throw new Error('logger failed')
    })
    const savedConsoleError = console.error
    const printed: unknown[][] = []
    console.error = (...args: unknown[]) => printed.push(args)
    try {
      expect(() => pool.emit('error', new Error('closed'), {})).not.toThrow()
    } finally {
      console.error = savedConsoleError
    }
    expect(printed.length).toEqual(1)
  })

  it('leaves the ages undefined for a connection it never saw', () => {
    const pool = new Pool()
    const reported: IdleConnectionError[] = []
    reportIdleConnectionErrors(pool, (event) => reported.push(event))

    pool.emit('error', new Error('closed'), {})

    expect(reported[0]?.ageMs).toEqual(undefined)
    expect(reported[0]?.idleMs).toEqual(undefined)
  })
})

describe(createIdleConnectionErrorLogger.name, () => {
  // Why: surviving the error must not hide it, and the code and ages are what
  // tell an idle timeout from a real failure. How: one event, a mocked logger.
  it('warns with the Postgres code and the connection ages', () => {
    const warn = mockFn<Logger['warn']>(() => {})
    const error = Object.assign(new Error('idle-session timeout'), {
      code: '57P05',
    })
    const event = {
      error,
      ageMs: 3_605_000,
      idleMs: 3_600_000,
      poolTotalCount: 19,
      poolIdleCount: 18,
    }

    createIdleConnectionErrorLogger(mockObject<Logger>({ warn }))(event)

    expect(warn).toHaveBeenOnlyCalledWith('Idle database connection closed', {
      ...event,
      code: '57P05',
    })
  })
})
