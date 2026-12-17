import type { HttpClient } from '@l2beat/shared'
import { expect, mockFn, mockObject } from 'earl'
import { httpResource } from './httpResource'

const BODY =
  '<html><script src="/_next/static/abc123/_buildManifest.js"></script>v1.8.0</html>'

function context(body = BODY, init?: ResponseInit) {
  const fetchRaw = mockFn().resolvesTo(new Response(body, init))
  return { http: mockObject<HttpClient>({ fetchRaw }), fetchRaw }
}

describe(httpResource.name, () => {
  it('keeps headers, the body hash and extracts', async () => {
    const { http, fetchRaw } = context(BODY, {
      headers: { ETag: '"e1"', 'last-modified': 'Tue, 01 Dec 2026' },
    })
    const result = await httpResource.fetch(
      {
        url: 'https://app.example.com',
        headers: ['ETag'],
        hash: true,
        extract: {
          buildId: '/_next/static/([^/]+)/_buildManifest',
          version: 'v\\d+\\.\\d+\\.\\d+',
        },
      },
      { http },
    )

    expect(result).toEqual({
      headers: { etag: '"e1"' },
      sha256:
        'a0b8cfe8fe6883ee92894636b18d72d5a8652202ccf8a0b030621303dee777af',
      extract: { buildId: 'abc123', version: 'v1.8.0' },
    })
    expect(fetchRaw).toHaveBeenOnlyCalledWith('https://app.example.com', {
      timeout: 30_000,
    })
  })

  it('cancels the body when only headers are kept', async () => {
    let cancelled = false
    const body = new ReadableStream(
      {
        pull() {
          throw new Error('Body read')
        },
        cancel() {
          cancelled = true
        },
      },
      { highWaterMark: 0 },
    )
    const fetchRaw = mockFn().resolvesTo(
      new Response(body, { headers: { etag: '"e1"' } }),
    )
    const http = mockObject<HttpClient>({ fetchRaw })
    const result = await httpResource.fetch(
      { url: 'https://app.example.com', headers: ['etag'] },
      { http },
    )

    expect(result).toEqual({ headers: { etag: '"e1"' } })
    expect(cancelled).toEqual(true)
  })

  it('throws when an extract finds no match', async () => {
    await expect(
      httpResource.fetch(
        { url: 'https://app.example.com', extract: { id: 'nothing-(\\d+)' } },
        context(),
      ),
    ).toBeRejectedWith('Extract found no match')
  })

  it('throws when a header is missing', async () => {
    await expect(
      httpResource.fetch(
        { url: 'https://app.example.com', headers: ['etag'] },
        context(),
      ),
    ).toBeRejectedWith('Response header missing')
  })

  it('throws on an HTTP error', async () => {
    await expect(
      httpResource.fetch(
        { url: 'https://app.example.com', hash: true },
        context('', { status: 404 }),
      ),
    ).toBeRejectedWith('HTTP error: 404')
  })

  it('validates params', () => {
    for (const params of [
      { url: 'http://app.example.com', hash: true },
      { url: 'https://app.example.com' },
      { url: 'https://app.example.com', extract: { bad: '(' } },
      { url: 'https://app.example.com', headers: ['bad header'] },
      { url: 'https://app.example.com', headers: ['__Proto__'] },
      {
        url: 'https://app.example.com',
        extract: JSON.parse('{"__proto__":"a"}'),
      },
    ]) {
      expect(httpResource.params.safeValidate(params).success).toEqual(false)
    }
    expect(
      httpResource.params.safeValidate({
        url: 'https://app.example.com',
        headers: ['x_build_id', 'x.version'],
      }).success,
    ).toEqual(true)
  })
})
