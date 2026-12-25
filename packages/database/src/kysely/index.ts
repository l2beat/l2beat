import { AsyncLocalStorage } from 'node:async_hooks'
import {
  type IsolationLevel,
  Kysely,
  type Transaction as KyselyTransaction,
  type LogConfig,
  type LogEvent,
  PostgresDialect,
  type PostgresDialectConfig,
  PostgresDriver,
} from 'kysely'
import { defaults, Pool, type PoolConfig, types } from 'pg'
import type { DB as GeneratedDB } from './generated/types'
import {
  type ConnectionError,
  printConnectionError,
  reportConnectionErrors,
} from './reportConnectionErrors'

export type { ConnectionError }

export type KyselyLogEvent = LogEvent
export type DB = GeneratedDB
// Interpret `timestamp without time zone` as UTC
defaults.parseInputDatesAsUTC = true
types.setTypeParser(types.builtins.TIMESTAMP, (value) => new Date(value + 'Z'))

export type Transaction = Omit<KyselyTransaction<DB>, 'transaction'>
export type QueryBuilder = Omit<Kysely<DB>, 'transaction'>

export type DatabaseConfig = PoolConfig & {
  log?: LogConfig
  /** Prints to stderr by default. A service should pass its own logger. */
  onConnectionError?: (event: ConnectionError) => void
}

export class DatabaseClient {
  private readonly kysely: Kysely<DB>
  private context = new AsyncLocalStorage<{
    trx: Transaction
    isolationLevel?: IsolationLevel
  }>()

  constructor({
    log,
    onConnectionError = printConnectionError,
    ...config
  }: DatabaseConfig) {
    const pool = new Pool({ types, ...config })
    reportConnectionErrors(pool, onConnectionError)
    this.kysely = new Kysely<DB>({
      dialect: new Dialect({ pool }),
      log,
    })
  }

  get db(): QueryBuilder {
    return this.context.getStore()?.trx ?? this.kysely
  }

  // Runs cb once. A failed transaction is never retried here, so a
  // serialization failure (SQLSTATE 40001) reaches the caller.
  async transaction<T>(
    cb: () => Promise<T>,
    isolationLevel?: IsolationLevel,
  ): Promise<T> {
    const outer = this.context.getStore()
    if (outer) {
      if (
        isolationLevel !== undefined &&
        isolationLevel !== outer.isolationLevel
      ) {
        throw new Error('Nested transaction asks for another isolation level', {
          cause: { outer: outer.isolationLevel, nested: isolationLevel },
        })
      }
      return cb()
    }
    // setIsolationLevel returns a new builder, leaving the one it is called on
    const tx =
      isolationLevel === undefined
        ? this.kysely.transaction()
        : this.kysely.transaction().setIsolationLevel(isolationLevel)
    return await tx.execute((trx) =>
      this.context.run({ trx, isolationLevel }, cb),
    )
  }

  close() {
    return this.kysely.destroy()
  }
}

class Dialect extends PostgresDialect {
  constructor(private readonly config: PostgresDialectConfig) {
    super(config)
  }

  override createDriver() {
    return new Driver(this.config)
  }
}

/**
 * On a lost connection the rollback fails too, and Kysely would throw that
 * error in place of the one that caused the rollback.
 */
class Driver extends PostgresDriver {
  override async rollbackTransaction(
    ...args: Parameters<PostgresDriver['rollbackTransaction']>
  ) {
    try {
      await super.rollbackTransaction(...args)
    } catch {}
  }
}
