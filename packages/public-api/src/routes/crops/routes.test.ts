import { expect } from 'earl'
import express from 'express'
import type { AddressInfo } from 'net'
import { OpenApi } from '../../OpenApi'
import { addCropsRoutes } from './routes'

// Why: the CROPS endpoints are static files that Cloudflare answers on this
// host. This server has two jobs for them: list them in the one document
// people read, and keep them reachable if the Cloudflare route goes missing.
// How: the real routes on a real Express app on a random port. Redirects are
// not followed, so the tests read where a request is sent.
describe('CROPS routes', () => {
  let baseUrl: string
  let close: () => void
  let openapi: OpenApi

  beforeEach(async () => {
    const app = express()
    openapi = new OpenApi(app, {} as never)
    addCropsRoutes(openapi, app)
    const server = app.listen(0)
    await new Promise((resolve) => server.once('listening', resolve))
    baseUrl = `http://localhost:${(server.address() as AddressInfo).port}`
    close = () => server.close()
  })

  afterEach(() => close())

  it('lists the three endpoints under the crops tag', () => {
    const { paths } = openapi.getOpenApiSchema()

    expect(Object.keys(paths).sort()).toEqual([
      '/v1/crops/address/{chainId}/{address}.json',
      '/v1/crops/project/{id}.json',
      '/v1/crops/projects.json',
    ])
    for (const path of Object.values(paths)) {
      expect(path.get?.tags).toEqual(['crops'])
    }
  })

  it('publishes the schema every endpoint answers with', () => {
    const { paths, components } = openapi.getOpenApiSchema()

    for (const path of Object.values(paths)) {
      const schema = path.get?.responses[200]?.content?.['application/json']
        .schema as { $ref: string }
      const name = schema.$ref.replace('#/components/schemas/', '')
      expect(components.schemas[name]).not.toBeNullish()
    }
  })

  it('refuses to document the same routes twice', () => {
    expect(() => {
      addCropsRoutes(openapi, express())
      openapi.getOpenApiSchema()
    }).toThrow('is documented twice')
  })

  it('sends a request that reached this server on to the files, at the path every version of them has', async () => {
    const address = '1/0x000000000022d473030f116ddee9f6b43ac78ba3.json'

    const res = await fetch(`${baseUrl}/v1/crops/address/${address}`, {
      redirect: 'manual',
    })

    expect(res.status).toEqual(307)
    expect(res.headers.get('location')).toEqual(
      `https://crops.ethbeat.org/v1/address/${address}`,
    )
    expect(res.headers.get('cache-control')).toEqual('no-store')
  })

  it('sends the list on to the file the list was first published as', async () => {
    const res = await fetch(`${baseUrl}/v1/crops/projects.json`, {
      redirect: 'manual',
    })

    expect(res.headers.get('location')).toEqual(
      'https://crops.ethbeat.org/v1/crops.json',
    )
  })

  it('cannot be made to redirect to another host', async () => {
    const res = await fetch(`${baseUrl}/v1/crops//evil.example/x`, {
      redirect: 'manual',
    })

    expect(res.headers.get('location')).toEqual(
      'https://crops.ethbeat.org/v1//evil.example/x',
    )
  })
})
