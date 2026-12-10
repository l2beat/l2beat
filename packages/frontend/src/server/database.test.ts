import type { Logger } from '@l2beat/backend-tools'
import type { KyselyLogEvent } from '@l2beat/database'
import { expect, mockFn, mockObject } from 'earl'
import { makeDbLogger } from './database'
import {
  runInBackground,
  runWithRequestContext,
  wrapDatabaseWithQueryNames,
} from './utils/requestContext'

describe(makeDbLogger.name, () => {
  // Each case issues a query through a wrapped repository, as getDb() callers
  // do, and inspects what reaches the logger.
  const QUERY = {
    sql: 'select * from "Activity" where "projectId" = $1',
    parameters: ['arbitrum'],
    query: {} as KyselyLogEvent['query']['query'],
  }
  const USER_REQUEST = {
    userWaiting: true,
    requestId: 'request-1',
    requestPath: '/scaling/activity',
  }

  function setup(event: KyselyLogEvent) {
    const info = mockFn<Logger['info']>(() => {})
    const error = mockFn<Logger['error']>(() => {})
    const logger = mockObject<Logger>({
      for: () => mockObject<Logger>({ info, error }),
    })
    const log = makeDbLogger('Database', logger)
    const database = wrapDatabaseWithQueryNames({
      activity: {
        async getByProject() {
          await Promise.resolve()
          log(event)
        },
      },
    })
    return { database, info, error }
  }

  it('logs a query a user waits on, named after its repository method', async () => {
    const { database, info } = setup({
      level: 'query',
      queryDurationMillis: 310,
      query: QUERY,
    })

    await runWithRequestContext(USER_REQUEST, () =>
      database.activity.getByProject(),
    )

    expect(info).toHaveBeenOnlyCalledWith('Query executed', {
      queryName: 'activity.getByProject',
      durationMs: 310,
      userWaiting: true,
      requestId: 'request-1',
      requestPath: '/scaling/activity',
      trpcPath: undefined,
      sql: 'select * from "Activity" where "projectId" = \'arbitrum\'',
    })
  })

  it('skips queries nobody waits on, also when a request started them', async () => {
    const { database, info } = setup({
      level: 'query',
      queryDurationMillis: 310,
      query: QUERY,
    })

    await database.activity.getByProject()
    await runWithRequestContext(USER_REQUEST, () =>
      runInBackground(() => database.activity.getByProject()),
    )

    expect(info).not.toHaveBeenCalled()
  })

  it('logs a failed query even when nobody waits on it', async () => {
    const { database, error } = setup({
      level: 'error',
      error: new Error('statement timeout'),
      queryDurationMillis: 20_000,
      query: QUERY,
    })

    await runInBackground(() => database.activity.getByProject())

    expect(error).toHaveBeenCalledTimes(1)
    expect(error.calls[0]?.args[1]).toEqual(
      expect.subset({ queryName: 'activity.getByProject', userWaiting: false }),
    )
  })
})
