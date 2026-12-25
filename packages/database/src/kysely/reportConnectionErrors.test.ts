import { EventEmitter } from 'node:events'
import type { Logger } from '@l2beat/backend-tools'
import FakeTimers from '@sinonjs/fake-timers'
import { expect, mockFn, mockObject } from 'earl'
import { Pool } from 'pg'
import {
  type ConnectionError,
  createConnectionErrorLogger,
  reportConnectionErrors,
} from './reportConnectionErrors'

// Drives the pool's events by hand: no connection is ever opened, so the test
// needs no Postgres. The pool's counts are therefore zero.
describe(reportConnectionErrors.name, () => {
  let clock: FakeTimers.InstalledClock
  beforeEach(() => {
    clock = FakeTimers.install({ now: 0, toFake: ['Date'] })
  })
  afterEach(() => {
    clock.uninstall()
  })

  it('reports how long the connection lived and sat idle', () => {
    const pool = new Pool()
    const reported: ConnectionError[] = []
    reportConnectionErrors(pool, (event) => reported.push(event), true)
    const client = new EventEmitter()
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
        inUse: false,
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
    reportConnectionErrors(pool, () => {}, false)
    expect(() => pool.emit('error', error, {})).not.toThrow()
  })

  it('keeps a reporter that throws from becoming an uncaught exception', () => {
    const pool = new Pool()
    reportConnectionErrors(
      pool,
      () => {
        throw new Error('logger failed')
      },
      false,
    )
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

  // Why: pg-pool stops listening to a connection it hands out, and a reset
  // socket emits a second error once it closes. How: the events in the order pg
  // emits them, with the second error before and after the release.
  for (const releasedFirst of [false, true]) {
    it(`reports a connection lost in use once, ${releasedFirst ? 'after' : 'before'} its release`, () => {
      const pool = new Pool()
      const reported: ConnectionError[] = []
      reportConnectionErrors(pool, (event) => reported.push(event), true)
      const client = new EventEmitter()
      const error = new Error('read ECONNRESET')

      pool.emit('connect', client)
      pool.emit('acquire', client)
      clock.tick(1_000)
      client.emit('error', error)
      if (releasedFirst) {
        pool.emit('release', undefined, client)
        pool.emit('error', new Error('closed'), client)
      } else {
        client.emit('error', new Error('closed'))
      }

      expect(reported).toEqual([
        {
          error,
          inUse: true,
          ageMs: 1_000,
          idleMs: undefined,
          poolTotalCount: 0,
          poolIdleCount: 0,
        },
      ])
    })
  }

  // Why: background jobs that stop for good on a failed query rely on the
  // restart. How: Node throws an 'error' event that nobody listens to.
  it('lets a connection lost in use end the process unless told to survive', () => {
    const pool = new Pool()
    reportConnectionErrors(pool, () => {}, false)
    const client = new EventEmitter()
    const error = new Error('read ECONNRESET')

    pool.emit('connect', client)
    pool.emit('acquire', client)

    expect(() => client.emit('error', error)).toThrow(error.message)
  })

  it('leaves the ages undefined for a connection it never saw', () => {
    const pool = new Pool()
    const reported: ConnectionError[] = []
    reportConnectionErrors(pool, (event) => reported.push(event), true)

    pool.emit('error', new Error('closed'), {})

    expect(reported[0]?.ageMs).toEqual(undefined)
    expect(reported[0]?.idleMs).toEqual(undefined)
  })
})

describe(createConnectionErrorLogger.name, () => {
  // Why: surviving the error must not hide it, and the code and ages are what
  // tell an idle timeout from a real failure. How: one event, a mocked logger.
  it('warns with the Postgres code and the connection ages', () => {
    const warn = mockFn<Logger['warn']>(() => {})
    const error = Object.assign(new Error('idle-session timeout'), {
      code: '57P05',
    })
    const event = {
      error,
      inUse: false,
      ageMs: 3_605_000,
      idleMs: 3_600_000,
      poolTotalCount: 19,
      poolIdleCount: 18,
    }

    createConnectionErrorLogger(mockObject<Logger>({ warn }))(event)

    const { inUse: _, ...fields } = event
    expect(warn).toHaveBeenOnlyCalledWith('Idle database connection closed', {
      ...fields,
      code: '57P05',
    })
  })
})
