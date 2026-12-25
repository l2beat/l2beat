import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import http, { type IncomingHttpHeaders } from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import path from 'node:path'
import {
  brotliCompressSync,
  brotliDecompressSync,
  constants,
  gunzipSync,
} from 'node:zlib'
import compression from 'compression'
import { expect } from 'earl'
import express from 'express'
import { ClientAssetsMiddleware } from './ClientAssetsMiddleware'

// Why: browsers and the CDN keep these files for a year, so a wrong encoding
// or a mixed-up body would stay broken for that long.
// How: real files behind the real compression middleware, read with raw HTTP
// requests, because `fetch` decompresses and adds headers of its own.
describe(ClientAssetsMiddleware.name, () => {
  const code = 'export const answer = 42;\n'.repeat(200)
  // Another level than the compression middleware uses, to tell them apart
  const copy = brotliCompressSync(code, {
    params: {
      [constants.BROTLI_PARAM_QUALITY]: 11,
      [constants.BROTLI_PARAM_LGWIN]: 16,
    },
  })
  let dir: string
  let server: http.Server

  before(async () => {
    dir = mkdtempSync(path.join(tmpdir(), 'client-assets-'))
    writeFileSync(path.join(dir, 'page.js'), code)
    writeFileSync(path.join(dir, 'page.js.br'), copy)
    writeFileSync(path.join(dir, 'tiny.js'), 'let a')

    const app = express()
    app.use(compression())
    app.use('/assets', ClientAssetsMiddleware(dir))
    server = app.listen(0)
    await new Promise((resolve) => server.once('listening', resolve))
  })

  after(async () => {
    await new Promise((resolve) => server.close(resolve))
    rmSync(dir, { recursive: true, force: true })
  })

  it('sends the copy as it is on disk, with the headers of the script', async () => {
    const { status, headers, body } = await request('page.js', {
      'accept-encoding': 'gzip, deflate, br, zstd',
    })

    expect(status).toEqual(200)
    expect(body.equals(copy)).toEqual(true)
    expect(headers['content-encoding']).toEqual('br')
    expect(headers['content-length']).toEqual(copy.length.toString())
    expect(headers['content-type']).toEqual('text/javascript')
    expect(headers['cache-control']).toEqual(
      'public,max-age=31536000,immutable',
    )
    expect(headers.vary).toEqual('Accept-Encoding')
  })

  it('answers HEAD with the headers of the copy', async () => {
    const { headers, body } = await request(
      'page.js',
      { 'accept-encoding': 'br' },
      'HEAD',
    )

    expect(headers['content-encoding']).toEqual('br')
    expect(headers['content-length']).toEqual(copy.length.toString())
    expect(body.length).toEqual(0)
  })

  for (const acceptEncoding of ['gzip', 'gzip, br;q=0']) {
    it(`sends gzip for "${acceptEncoding}"`, async () => {
      const { headers, body } = await request('page.js', {
        'accept-encoding': acceptEncoding,
      })

      expect(headers['content-encoding']).toEqual('gzip')
      expect(headers.vary).toEqual('Accept-Encoding')
      expect(gunzipSync(body).toString()).toEqual(code)
    })
  }

  for (const headers of [{}, { 'accept-encoding': 'identity' }]) {
    it(`sends the script itself for ${JSON.stringify(headers)}`, async () => {
      const response = await request('page.js', headers)

      expect(response.headers['content-encoding']).toEqual(undefined)
      expect(response.headers.vary).toEqual('Accept-Encoding')
      expect(response.body.toString()).toEqual(code)
    })
  }

  // A client may hold the start of another compression of the same file
  it('sends the whole file when asked for a part', async () => {
    const { status, headers, body } = await request('page.js', {
      'accept-encoding': 'br',
      range: 'bytes=10-',
    })

    expect(status).toEqual(200)
    expect(headers['content-range']).toEqual(undefined)
    expect(brotliDecompressSync(body).toString()).toEqual(code)
  })

  it('sends a file that has no copy', async () => {
    const { headers, body } = await request('tiny.js', {
      'accept-encoding': 'br',
    })

    expect(headers['content-encoding']).toEqual(undefined)
    expect(body.toString()).toEqual('let a')
  })

  function request(file: string, headers: IncomingHttpHeaders, method = 'GET') {
    const { port } = server.address() as AddressInfo
    return new Promise<{
      status?: number
      headers: IncomingHttpHeaders
      body: Buffer
    }>((resolve, reject) => {
      http
        .request({ port, path: `/assets/${file}`, headers, method }, (res) => {
          const chunks: Buffer[] = []
          res.on('data', (chunk) => chunks.push(chunk))
          res.on('error', reject)
          res.on('end', () =>
            resolve({
              status: res.statusCode,
              headers: res.headers,
              body: Buffer.concat(chunks),
            }),
          )
        })
        .on('error', reject)
        .end()
    })
  }
})
