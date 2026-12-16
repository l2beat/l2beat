import type { AddressInfo } from 'node:net'
import type { Logger } from '@l2beat/backend-tools'
import {
  createQueryLogger,
  type KyselyLogEvent,
  runInBackground,
  wrapDatabaseWithQueryNames,
} from '@l2beat/database'
import { expect, mockFn, mockObject } from 'earl'
import express from 'express'
import { loggerMiddleware } from './loggerMiddleware'

describe(loggerMiddleware.name, () => {
  async function request(logQueries: boolean, userAgent = 'test') {
    const info = mockFn<Logger['info']>(() => {})
    const error = mockFn<Logger['error']>(() => {})
    const logger: Logger = mockObject<Logger>({
      info,
      error,
      for: () => logger,
    })
    const log = createQueryLogger(logger, true)
    const database = wrapDatabaseWithQueryNames({
      activity: {
        async getByProject(failed = false) {
          await Promise.resolve()
          const event = {
            queryDurationMillis: 310,
            query: {
              sql: 'select $1',
              parameters: failed ? [1n] : ['arbitrum'],
              query: {} as KyselyLogEvent['query']['query'],
            },
          }
          if (failed) {
            log({ ...event, level: 'error', error: new Error('timeout') })
          } else {
            log({ ...event, level: 'query' })
          }
        },
      },
    })
    const app = express()
    app.use(loggerMiddleware(logger, logQueries))
    app.get('/v1/activity', async (_, res) => {
      await database.activity.getByProject()
      await runInBackground(() => database.activity.getByProject())
      await runInBackground(() => database.activity.getByProject(true))
      res.sendStatus(200)
    })
    const server = app.listen(0)
    try {
      await new Promise((resolve) => server.once('listening', resolve))
      const { port } = server.address() as AddressInfo
      const response = await fetch(
        `http://localhost:${port}/v1/activity?apiKey=secret`,
        { headers: { 'user-agent': userAgent } },
      )
      expect(response.status).toEqual(200)
      return { info, error }
    } finally {
      server.close()
    }
  }

  it('links only the foreground query to the HTTP logs and keeps background errors', async () => {
    const { info, error } = await request(true)
    const start = info.calls[0]?.args[1] as { requestId: string }
    expect(start.requestId).toBeA(String)
    expect(info).toHaveBeenCalledTimes(3)
    expect(info.calls[1]?.args).toEqual([
      'Query executed',
      expect.subset({
        requestId: start.requestId,
        requestPath: '/v1/activity',
        queryName: 'activity.getByProject',
        durationMs: 310,
        userWaiting: true,
        sqlTemplate: 'select $1',
        queryParameters: '["arbitrum"]',
      }),
    ])
    expect(info.calls[2]?.args[1]).toEqual(
      expect.subset({ requestId: start.requestId }),
    )
    expect(error).toHaveBeenOnlyCalledWith(
      'Query failed',
      expect.subset({
        sql: 'select $1',
        error: expect.a(Error),
        userWaiting: false,
        requestId: undefined,
        queryName: 'activity.getByProject',
      }),
    )
    expect(JSON.stringify(info.calls)).not.toInclude('secret')
  })

  it('skips health checks', async () => {
    const { info } = await request(true, 'Cloudflare-Healthchecks')
    expect(info).not.toHaveBeenCalled()
  })

  it('leaves requests outside the query context when disabled', async () => {
    const { info } = await request(false)
    expect(info).toHaveBeenCalledTimes(2)
  })
})
