import type { AddressInfo } from 'node:net'
import * as trpcExpress from '@trpc/server/adapters/express'
import { expect } from 'earl'
import express from 'express'
import { procedure, router } from '../trpc/trpc'
import { getRequestContext, type RequestContext } from '../utils/requestContext'
import { RequestContextMiddleware } from './RequestContextMiddleware'
import { RequestIdMiddleware } from './RequestIdMiddleware'

describe(RequestContextMiddleware.name, () => {
  // Real HTTP requests through the real tRPC adapter, which reads the body
  // itself and so is where an async context would get lost.
  let seen: (RequestContext | undefined)[]
  let origin: string
  let close: () => void

  before(async () => {
    const remember = procedure.mutation(
      () => void seen.push(getRequestContext()),
    )
    const app = express()
    app.use(RequestIdMiddleware())
    app.use(RequestContextMiddleware())
    app.use(
      '/api/trpc',
      trpcExpress.createExpressMiddleware({
        router: router({ remember }),
        createContext: ({ req }) => ({
          headers: new Headers(req.headers as Record<string, string>),
        }),
      }),
    )
    const server = app.listen(0)
    await new Promise((resolve) => server.once('listening', resolve))
    origin = `http://localhost:${(server.address() as AddressInfo).port}`
    close = () => server.close()
  })

  beforeEach(() => {
    seen = []
  })

  after(() => close())

  function post(headers: Record<string, string>) {
    return fetch(`${origin}/api/trpc/remember`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...headers },
      body: '{}',
    })
  }

  it('gives a tRPC procedure the context of its request', async () => {
    const response = await post({ 'x-request-id': 'request-1' })

    expect(response.status).toEqual(200)
    expect(seen).toEqual([
      {
        userWaiting: true,
        requestId: 'request-1',
        requestPath: '/api/trpc/remember',
        trpcPath: 'remember',
      },
    ])
  })

  it('counts nobody as waiting on a Cloudflare health check', async () => {
    await post({
      'user-agent': 'Mozilla/5.0 (compatible; Cloudflare-Healthchecks/1.0)',
    })

    expect(seen[0]?.userWaiting).toEqual(false)
  })
})
