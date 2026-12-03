import { Logger } from '@l2beat/backend-tools'
import FakeTimers, { type InstalledClock } from '@sinonjs/fake-timers'
import { TRPCClientError } from '@trpc/client'
import { expect, mockFn, mockObject } from 'earl'
import { getTokenDbClient } from './client'

describe(getTokenDbClient.name, () => {
  const originalFetch = globalThis.fetch
  let clock: InstalledClock
  let responses: (() => Response)[]
  let requests: number[]

  beforeEach(() => {
    clock = FakeTimers.install({
      toFake: ['setTimeout', 'clearTimeout', 'Date'],
    })
    responses = []
    requests = []
    globalThis.fetch = async () => {
      requests.push(Date.now())
      const next = responses.shift()
      if (!next) {
        throw new Error('Unexpected request')
      }
      return next()
    }
  })

  afterEach(() => {
    clock.uninstall()
    globalThis.fetch = originalFetch
  })

  it('does not retry without the retry option', async () => {
    responses.push(() => htmlError(502))
    const client = getTokenDbClient({ apiUrl: API_URL, authToken: undefined })

    const result = await settle(
      client.abstractTokens.getAllWithDeployedTokens.query(),
    )

    expect(requests).toHaveLength(1)
    expect(result.error).toBeA(TRPCClientError)
    expect((result.error as Error).message).toInclude('is not valid JSON')
  })

  for (const [name, response] of [
    ['HTML error page', () => htmlError(502)],
    ['tRPC internal server error', () => trpcError(500)],
    [
      'non-tRPC 503 response',
      () => Response.json({ error: 'unavailable' }, { status: 503 }),
    ],
    ['tRPC too many requests', () => trpcError(429)],
    [
      'network error',
      () => {
        throw new TypeError('fetch failed')
      },
    ],
  ] as const) {
    it(`retries a query after ${name}`, async () => {
      const logger = mockObject<Logger>({ warn: mockFn().returns(undefined) })
      responses.push(response, response, ok)
      const client = getTokenDbClient({
        apiUrl: API_URL,
        authToken: undefined,
        retry: { logger },
      })

      const result = await settle(
        client.abstractTokens.getAllWithDeployedTokens.query(),
      )

      expect(result).toEqual({
        value: { abstractTokens: [], deployedWithoutAbstractTokens: [] },
      })
      expect(requests).toHaveLength(3)
      expect(logger.warn).toHaveBeenCalledTimes(2)
      expect(logger.warn).toHaveBeenNthCalledWith(
        2,
        'Retrying Token DB query',
        {
          path: 'abstractTokens.getAllWithDeployedTokens',
          nextAttempt: 3,
          error: expect.a(String),
        },
      )
    })
  }

  it('accepts a JSON content type in any case', async () => {
    responses.push(
      () =>
        new Response(ok().body, {
          headers: { 'content-type': 'Application/JSON; charset=utf-8' },
        }),
    )
    const client = getTokenDbClient({
      apiUrl: API_URL,
      authToken: undefined,
      retry: { logger: Logger.SILENT },
    })

    const result = await settle(
      client.abstractTokens.getAllWithDeployedTokens.query(),
    )

    expect(result).toEqual({
      value: { abstractTokens: [], deployedWithoutAbstractTokens: [] },
    })
  })

  it('waits 1, 2, 4 and 8 seconds, then surfaces the last error', async () => {
    responses.push(...Array(5).fill(() => htmlError(502)))
    const client = getTokenDbClient({
      apiUrl: API_URL,
      authToken: undefined,
      retry: { logger: Logger.SILENT },
    })

    const { error } = await settle(
      client.abstractTokens.getAllWithDeployedTokens.query(),
    )

    // +1 ms per attempt: the batch link dispatches on setTimeout(0)
    expect(requests.map((at, i) => at - (requests[i - 1] ?? at))).toEqual([
      0, 1001, 2001, 4001, 8001,
    ])
    expect(error).toBeA(TRPCClientError)
    expectNonJsonStatus(error, 502)
  })

  for (const status of [403, 200]) {
    it(`does not retry an HTML response with status ${status}`, async () => {
      responses.push(() => htmlError(status))
      const client = getTokenDbClient({
        apiUrl: API_URL,
        authToken: undefined,
        retry: { logger: Logger.SILENT },
      })

      const result = await settle(
        client.abstractTokens.getAllWithDeployedTokens.query(),
      )

      expect(requests).toHaveLength(1)
      expectNonJsonStatus(result.error, status)
    })
  }

  it('does not retry an aborted query', async () => {
    const logger = mockObject<Logger>({ warn: mockFn().returns(undefined) })
    const controller = new AbortController()
    responses.push(() => {
      controller.abort()
      throw new DOMException('This operation was aborted', 'AbortError')
    })
    const client = getTokenDbClient({
      apiUrl: API_URL,
      authToken: undefined,
      retry: { logger },
    })

    const result = await settle(
      client.abstractTokens.getAllWithDeployedTokens.query(undefined, {
        signal: controller.signal,
      }),
    )

    expect(result.error).toBeA(TRPCClientError)
    expect(logger.warn).not.toHaveBeenCalled()
  })

  it('does not retry a tRPC client error', async () => {
    responses.push(() => trpcError(400))
    const client = getTokenDbClient({
      apiUrl: API_URL,
      authToken: undefined,
      retry: { logger: Logger.SILENT },
    })

    const result = await settle(
      client.abstractTokens.getAllWithDeployedTokens.query(),
    )

    expect(requests).toHaveLength(1)
    expect(result.error).toBeA(TRPCClientError)
    expect((result.error as Error).message).toEqual('BAD_REQUEST')
  })

  it('does not retry a mutation', async () => {
    responses.push(() => htmlError(502))
    const client = getTokenDbClient({
      apiUrl: API_URL,
      authToken: undefined,
      retry: { logger: Logger.SILENT },
    })

    const result = await settle(
      client.tokenIngestionQueue.approve.mutate({ chain: 'a', address: 'b' }),
    )

    expect(requests).toHaveLength(1)
    expect(result.error).toBeA(TRPCClientError)
    expectNonJsonStatus(result.error, 502)
  })

  function expectNonJsonStatus(error: unknown, status: number) {
    expect((error as Error).message).toEqual(
      'Token DB responded with a non-JSON body',
    )
    expect(((error as Error).cause as { status?: number }).status).toEqual(
      status,
    )
  }

  async function settle<T>(
    promise: Promise<T>,
  ): Promise<{ value?: T; error?: unknown }> {
    const result = promise.then(
      (value) => ({ value }),
      (error: unknown) => ({ error }),
    )
    await clock.runAllAsync()
    return result
  }
})

const API_URL = 'http://token-db.test/trpc'

function ok() {
  return Response.json([
    {
      result: {
        data: { abstractTokens: [], deployedWithoutAbstractTokens: [] },
      },
    },
  ])
}

function htmlError(status: number) {
  return new Response('<!DOCTYPE html><html></html>', {
    status,
    headers: { 'content-type': 'text/html' },
  })
}

function trpcError(httpStatus: 400 | 429 | 500) {
  const code = {
    400: { code: 'BAD_REQUEST', jsonRpc: -32600 },
    429: { code: 'TOO_MANY_REQUESTS', jsonRpc: -32029 },
    500: { code: 'INTERNAL_SERVER_ERROR', jsonRpc: -32603 },
  }[httpStatus]
  return Response.json(
    [
      {
        error: {
          message: code.code,
          code: code.jsonRpc,
          data: { code: code.code, httpStatus },
        },
      },
    ],
    { status: httpStatus },
  )
}
