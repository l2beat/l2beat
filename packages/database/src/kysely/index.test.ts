import { EventEmitter } from 'node:events'
import { expect } from 'earl'
import { DatabaseClient } from './index'

describe(DatabaseClient.name, () => {
  // Why: a service that forgot onIdleConnectionError used to exit whenever the
  // server closed an idle connection. How: a fake pg client is used once, goes
  // back to the pool and then fails, as a real one does when its socket closes.
  it('survives and prints an idle connection error by default', async () => {
    const client = new FakeClient()
    const database = new DatabaseClient({ Client: clientFactory(client) })
    await database.transaction(async () => {})
    const error = new Error('Connection terminated unexpectedly')

    const printed = capturePrintedErrors(() => {
      expect(() => client.emit('error', error)).not.toThrow()
    })

    expect(printed).toEqual([
      [
        'Idle database connection closed',
        expect.subset({ error: error.stack, poolTotalCount: 0 }),
      ],
    ])
  })
})

class FakeClient extends EventEmitter {
  _queryable = true

  connect(callback: () => void) {
    callback()
  }

  query() {
    return Promise.resolve({ command: 'BEGIN', rows: [] })
  }

  end(callback?: () => void) {
    callback?.()
  }
}

function clientFactory(client: FakeClient) {
  // The pool calls it with `new`, which returns this object instead
  return function createClient() {
    return client
  } as unknown as new () => never
}

function capturePrintedErrors(run: () => void) {
  const savedConsoleError = console.error
  const printed: unknown[][] = []
  console.error = (...args: unknown[]) => printed.push(args)
  try {
    run()
  } finally {
    console.error = savedConsoleError
  }
  return printed
}
