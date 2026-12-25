import type { Database, InteropPluginSyncStateRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn } from 'earl'
import { mockDatabase } from '../../../../test/database'
import { SharedResyncCheck } from './SharedResyncCheck'

type GetAll = Database['interopPluginSyncState']['getAll']

describe(SharedResyncCheck.name, () => {
  // Why: one query instead of hundreds is the whole point of the class.
  // How: the checks come from separate callbacks of one turn, like the ticks of
  // syncers. Immediates always share a turn, while equal timers sometimes do not.
  it('answers checks made in one turn of the event loop with one query', async () => {
    const getAll = mockFn<GetAll>().resolvesTo([
      makeState({ pluginName: 'a', wipeRequired: true }),
      makeState({ pluginName: 'b', resyncRequestedFrom: UnixTime(1) }),
      makeState({ pluginName: 'c' }),
    ])
    const check = createCheck(getAll)

    const answers = await Promise.all(
      ['a', 'b', 'c', 'withoutRow'].map(
        (name) =>
          new Promise((resolve) =>
            setImmediate(() => resolve(check.mayBeRequested(name, 'base'))),
          ),
      ),
    )

    expect(answers).toEqual([true, true, false, false])
    expect(await check.mayBeRequested('a', 'ethereum')).toEqual(false)
    expect(getAll).toHaveBeenCalledTimes(2)
  })

  // Why: a request stored between the two checks is missing from the first
  // query, and the second syncer would notice it a whole interval later.
  it('does not answer a check with a query that is already running', async () => {
    let sendFirstReply = (_: InteropPluginSyncStateRecord[]) => {}
    const firstReply = new Promise<InteropPluginSyncStateRecord[]>(
      (resolve) => {
        sendFirstReply = resolve
      },
    )
    const getAll = mockFn<GetAll>()
      .returnsOnce(firstReply)
      .resolvesToOnce([makeState({ pluginName: 'a', wipeRequired: true })])
    const check = createCheck(getAll)

    const early = check.mayBeRequested('a', 'base')
    await new Promise((resolve) => setImmediate(resolve))
    expect(getAll).toHaveBeenCalledTimes(1)
    const late = check.mayBeRequested('a', 'base')

    expect(await late).toEqual(true)
    sendFirstReply([])
    expect(await early).toEqual(false)
  })

  // Why: "no request" may only come from the database. A failure must send all
  // waiting syncers to their own rows, and must not affect the next check.
  it('answers maybe to everyone when the query fails, and then asks again', async () => {
    const getAll = mockFn<GetAll>()
      .rejectsWithOnce(new Error('db down'))
      .resolvesToOnce([])
    const check = createCheck(getAll)

    const answers = await Promise.all([
      check.mayBeRequested('a', 'base'),
      check.mayBeRequested('b', 'base'),
    ])

    expect(answers).toEqual([true, true])
    expect(await check.mayBeRequested('a', 'base')).toEqual(false)
  })

  // Why: the database client has no timeout, so without one a single lost reply
  // would stop all syncers instead of one.
  it('answers maybe when the reply never arrives, and then asks again', async () => {
    const getAll = mockFn<GetAll>()
      .returnsOnce(new Promise(() => {}))
      .resolvesToOnce([])
    const check = createCheck(getAll, 20)

    expect(await check.mayBeRequested('a', 'base')).toEqual(true)
    expect(await check.mayBeRequested('a', 'base')).toEqual(false)
  })
})

function createCheck(getAll: GetAll, timeoutMs?: number) {
  const interopPluginSyncState = { getAll }
  return new SharedResyncCheck(
    mockDatabase({
      interopPluginSyncState:
        interopPluginSyncState as unknown as Database['interopPluginSyncState'],
    }),
    timeoutMs,
  )
}

function makeState(
  overrides: Partial<InteropPluginSyncStateRecord>,
): InteropPluginSyncStateRecord {
  return {
    pluginName: 'a',
    chain: 'base',
    lastError: null,
    resyncRequestedFrom: null,
    wipeRequired: false,
    ...overrides,
  }
}
