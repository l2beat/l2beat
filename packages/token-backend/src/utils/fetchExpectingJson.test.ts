import { TRPCClientError } from '@trpc/client'
import { expect, mockFn } from 'earl'
import { fetchExpectingJson, NonJsonResponseError } from './fetchExpectingJson'

describe(fetchExpectingJson.name, () => {
  it('parses a JSON answer as before', async () => {
    const response = new Response('{"result":{"data":1}}', {
      status: 200,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    })
    const fetchFn = mockFn().resolvesTo(response)

    const result = await fetchExpectingJson('https://token-db/x', {}, fetchFn)

    expect(await result.json()).toEqual({ result: { data: 1 } })
    expect(fetchFn).toHaveBeenOnlyCalledWith('https://token-db/x', {})
  })

  it('parses a JSON error that carries no JSON content type', async () => {
    // tRPC answers some early request errors this way.
    const response = new Response('{"error":{"code":-32600}}', { status: 400 })

    const result = await fetchExpectingJson(
      'https://token-db/x',
      undefined,
      mockFn().resolvesTo(response),
    )

    expect(result.status).toEqual(400)
    expect(await result.json()).toEqual({ error: { code: -32600 } })
  })

  it('says what answered with a web page, in a form the log keeps', async () => {
    const response = new Response('<!DOCTYPE html><title>Stop</title>', {
      status: 403,
      headers: {
        'content-type': 'text/html; charset=UTF-8',
        server: 'cloudflare',
        'cf-mitigated': 'challenge',
        'cf-ray': '8f1a2b3c4d5e6f70-WAW',
      },
    })
    const result = await fetchExpectingJson(
      'https://token-db/x',
      {},
      mockFn().resolvesTo(response),
    )

    const error = await result.json().catch((e: unknown) => e)

    expect(error).toBeA(NonJsonResponseError)
    // tRPC keeps it as the cause, and the logger writes the cause as JSON.
    const wrapped = TRPCClientError.from(error as Error)
    expect(wrapped.message).toEqual('Token DB did not answer with JSON')
    expect(JSON.parse(JSON.stringify(wrapped.cause))).toEqual({
      name: 'NonJsonResponseError',
      status: 403,
      contentType: 'text/html; charset=UTF-8',
      server: 'cloudflare',
      cfMitigated: 'challenge',
      cfRay: '8f1a2b3c4d5e6f70-WAW',
    })
  })

  it('says so for an empty answer', async () => {
    const response = new Response(null, { status: 502 })
    const result = await fetchExpectingJson(
      'https://token-db/x',
      {},
      mockFn().resolvesTo(response),
    )

    const error = await result.json().catch((e: unknown) => e)

    expect(JSON.parse(JSON.stringify(error))).toEqual({
      name: 'NonJsonResponseError',
      status: 502,
    })
  })

  it('passes on a failure that is not about parsing', async () => {
    const response = new Response('{}', { status: 200 })
    const failure = new TypeError('terminated')
    Object.defineProperty(response, 'json', {
      value: () => Promise.reject(failure),
      configurable: true,
    })
    const result = await fetchExpectingJson(
      'https://token-db/x',
      {},
      mockFn().resolvesTo(response),
    )

    expect(await result.json().catch((e: unknown) => e)).toEqual(failure)
  })
})
