import { EventEmitter } from 'node:events'
import { Socket } from 'node:net'
import { getEnv } from '@l2beat/backend-tools'
import { expect } from 'earl'
import { CompiledQuery } from 'kysely'
import { Client } from 'pg'
import {
  type ConnectionError,
  DatabaseClient,
  type DatabaseConfig,
} from './index'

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

  describe('with real Postgres', () => {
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
      connect()
    })

    afterEach(async () => {
      await database?.close()
    })

    const cuts = [
      {
        name: 'by the network',
        cut: async () => {
          setTimeout(() => sockets[0]?.destroy(), 50)
          await run('SELECT pg_sleep(1)')
        },
      },
      {
        name: 'by Postgres',
        cut: async () => {
          await run('SELECT pg_terminate_backend(pg_backend_pid())')
        },
      },
    ]

    // Why: pg-pool does not listen to a connection in use, so losing one used
    // to crash the process. How: the connection is cut while a query runs on it.
    for (const { name, cut } of cuts) {
      it(`survives a connection lost ${name} and writes nothing`, async () => {
        const transaction = database.transaction(async () => {
          await insertRow(name)
          await cut()
        })

        await expect(transaction).toBeRejected()
        expect(await countRows(name)).toEqual(0)
        expect(reported.length).toEqual(1)
        expect(sockets.length).toEqual(2)
      })
    }

    // Why: Kysely returns the connection to the pool even when ROLLBACK fails.
    // The next writes would join the open transaction and never be saved.
    // How: ROLLBACK fails without reaching Postgres, so the connection lives on.
    it('replaces a connection whose rollback failed', async () => {
      await database.close()
      connect({ Client: ClientFailingRollback })

      const transaction = database.transaction(async () => {
        await insertRow('unfinished')
        throw new Error('callback failed')
      })

      await expect(transaction).toBeRejectedWith('rollback failed')
      expect(await countRows('unfinished')).toEqual(0)
      const { rows } = await run(
        'SELECT pg_current_xact_id_if_assigned() AS id',
      )
      expect(rows).toEqual([{ id: null }])
      expect(sockets.length).toEqual(2)
    })

    // Why: closing healthy connections would make every transaction reconnect.
    it('keeps the connection after a commit and a rollback', async () => {
      await database.transaction(() => run('SELECT 1'))
      const failed = database.transaction(() => run('SELECT 1 / 0'))
      await expect(failed).toBeRejectedWith('division by zero')
      await run('SELECT 1')

      expect(sockets.length).toEqual(1)
    })

    function connect(config: Partial<DatabaseConfig> = {}) {
      database = new DatabaseClient({
        connectionString,
        max: 1,
        stream: () => {
          const socket = new Socket()
          sockets.push(socket)
          return socket
        },
        surviveConnectionLoss: true,
        onConnectionError: (event) => reported.push(event),
        ...config,
      })
    }

    function insertRow(id: string) {
      return run(
        `INSERT INTO "SyncMetadata" (feature, id, target) VALUES ('cut', '${id}', now())`,
      )
    }

    async function countRows(id: string) {
      const { rows } = await run(
        `SELECT 1 FROM "SyncMetadata" WHERE id = '${id}'`,
      )
      return rows.length
    }

    function run(sql: string) {
      return database.db.executeQuery(CompiledQuery.raw(sql))
    }
  })
})

class ClientFailingRollback extends Client {
  override query(...args: any[]): any {
    if (args[0] === 'rollback') {
      return Promise.reject(new Error('rollback failed'))
    }
    return super.query(...(args as [string]))
  }
}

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
