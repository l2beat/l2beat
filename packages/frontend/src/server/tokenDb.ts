import { createTokenDatabase, type TokenDatabase } from '@l2beat/database'
import { env } from '~/env'
import {
  createConnectionTag,
  makeDbLogger,
  makeIdleConnectionErrorLogger,
  pool,
  statementTimeout,
} from './database'
import { wrapDatabaseWithQueryNames } from './utils/requestContext'

let db: TokenDatabase | undefined

export function getTokenDb() {
  if (!db) {
    db = !env.MOCK
      ? wrapDatabaseWithQueryNames(
          createTokenDatabase({
            application_name: createConnectionTag(),
            connectionString: env.TOKENS_DATABASE_URL,
            ssl:
              env.NODE_ENV === 'production'
                ? { rejectUnauthorized: false }
                : undefined,
            ...pool(),
            ...statementTimeout(),
            log: env.TOKENS_DATABASE_LOG_ENABLED
              ? makeDbLogger('TokenDatabase')
              : undefined,
            onIdleConnectionError:
              makeIdleConnectionErrorLogger('TokenDatabase'),
          }),
        )
      : createThrowingProxy()
  }
  return db
}

function createThrowingProxy() {
  return new Proxy({} as TokenDatabase, {
    get: () => {
      throw new Error(
        'TokenDB has been called on mock! Report it to engineering team :)',
      )
    },
  })
}
