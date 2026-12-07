import { expect } from 'earl'
import express from 'express'
import { fetchFromRouter } from '~/test/fetchFromRouter'
import { TrailingSlashMiddleware } from './TrailingSlashMiddleware'

// Method: mount the middleware before a handler that answers every path with
// 200, then read the status and Location over HTTP without following it.
describe(TrailingSlashMiddleware.name, () => {
  it('redirects to the URL without the slash, keeping the query', async () => {
    expect(await request('/privacy/bn254-flows/')).toEqual({
      status: 301,
      location: '/privacy/bn254-flows',
    })
    expect(await request('/layer2s/summary//?tab=others&next=/a/')).toEqual({
      status: 301,
      location: '/layer2s/summary?tab=others&next=/a/',
    })
  })

  it('serves the home page and URLs without a trailing slash', async () => {
    for (const path of ['/', '/?ref=a/', '/faq', '/faq?next=/a/']) {
      expect(await request(path)).toEqual({ status: 200, location: null })
    }
  })

  it('never redirects to another host', async () => {
    expect(await request('//example.com/')).toEqual({
      status: 200,
      location: null,
    })
  })
})

async function request(path: string) {
  const router = express.Router()
  router.use(TrailingSlashMiddleware())
  router.use((_req, res) => {
    res.send('page')
  })
  const response = await fetchFromRouter(router, path, { redirect: 'manual' })
  return {
    status: response.status,
    location: response.headers.get('location'),
  }
}
