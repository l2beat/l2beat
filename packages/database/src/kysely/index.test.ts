import { EventEmitter } from 'node:events'
import { Socket } from 'node:net'
import { getEnv } from '@l2beat/backend-tools'
import { expect } from 'earl'
import { CompiledQuery } from 'kysely'
import { type ConnectionError, DatabaseClient } from './index'

describe(DatabaseClient.name, () => {
  // Why: a service that forgot onConnectionError used to exit whenever the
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

  // Why: pg-pool does not listen to a connection in use, so losing one used to
  // crash the process, and Kysely hid the reason behind its failed rollback.
  // How: real Postgres, with the connection cut while a query runs on it.
  describe('a connection lost in use', () => {
    const connectionString = getEnv().optionalString('TEST_DB_URL')
    let database: DatabaseClient
    let sockets: Socket[]
    let reported: ConnectionError[]

    beforeEach(function () {
      if (!connectionString) {
        this.skip()
      }
      sockets = []
      reported = []
      database = new DatabaseClient({
        connectionString,
        max: 1,
        stream: () => {
          const socket = new Socket()
          sockets.push(socket)
          return socket
        },
        onConnectionError: (event) => reported.push(event),
      })
    })

    afterEach(async () => {
      await database?.close()
    })

    const cuts = [
      {
        name: 'by the network',
        error: 'Connection terminated unexpectedly',
        cut: async () => {
          setTimeout(() => sockets[0]?.destroy(), 50)
          await run('SELECT pg_sleep(1)')
        },
      },
      {
        name: 'by Postgres',
        error: 'terminating connection due to administrator command',
        cut: async () => {
          await run('SELECT pg_terminate_backend(pg_backend_pid())')
        },
      },
    ]

    for (const { name, error, cut } of cuts) {
      it(`${name} fails its transaction and writes nothing`, async () => {
        const transaction = database.transaction(async () => {
          await run(
            `INSERT INTO "SyncMetadata" (feature, id, target) VALUES ('cut', '${name}', now())`,
          )
          await cut()
        })

        await expect(transaction).toBeRejectedWith(error)
        const { rows } = await run(
          `SELECT 1 FROM "SyncMetadata" WHERE id = '${name}'`,
        )
        expect(rows).toEqual([])
        expect(reported.map((event) => event.inUse)).toEqual([true])
      })
    }

    // Why: Postgres reports the reason before it closes the socket. In between,
    // pg-pool handed the dying connection to the next query. How: one
    // connection, with a second query waiting for it.
    it('does not go to the next waiting query', async () => {
      const [cut, waiting] = await Promise.allSettled([
        run('SELECT pg_terminate_backend(pg_backend_pid())'),
        run('SELECT 1 AS one'),
      ])

      expect(cut.status).toEqual('rejected')
      expect(waiting).toEqual({
        status: 'fulfilled',
        value: expect.subset({ rows: [{ one: 1 }] }),
      })
      expect(reported.length).toEqual(1)
    })

    function run(sql: string) {
      return database.db.executeQuery(CompiledQuery.raw(sql))
    }
  })
})

class FakeClient extends EventEmitter {
  _queryable = true
  connection = new EventEmitter()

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
