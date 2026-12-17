import type { HttpClient } from '@l2beat/shared'
import { createHash } from 'crypto'
import { expect, mockFn, mockObject } from 'earl'
import { gzipSync } from 'zlib'
import {
  StakalyticsClient,
  StakalyticsDataError,
  type StakalyticsManifest,
} from './StakalyticsClient'

const URL = 'https://example.com/dataset'

describe(StakalyticsClient.name, () => {
  describe(StakalyticsClient.prototype.getManifest.name, () => {
    it('fetches and validates the manifest', async () => {
      const manifest = createManifest({})
      const http = mockObject<HttpClient>({
        fetch: mockFn().resolvesTo({ ...manifest, format: 'x' }),
      })

      const result = await new StakalyticsClient(http, URL).getManifest()

      expect(result).toEqual(manifest)
      expect(http.fetch).toHaveBeenOnlyCalledWith(
        `${URL}/manifest.json`,
        expect.anything(),
      )
    })

    it('throws a data error on an invalid manifest', async () => {
      const http = mockObject<HttpClient>({
        fetch: mockFn().resolvesTo({ through_epoch: 'soon' }),
      })

      await expect(
        new StakalyticsClient(http, URL).getManifest(),
      ).toBeRejectedWith(
        StakalyticsDataError,
        'Stakalytics manifest is invalid',
      )
    })
  })

  describe(StakalyticsClient.prototype.readLines.name, () => {
    it('unpacks a gzipped file into lines', async () => {
      const text = 'a,b\r\n1,2\r\n3,"4, 5"\n'
      const body = gzipSync(text)
      const { client } = createClient(body)

      const lines = await collect(
        client.readLines(
          createManifest({ 'validators.csv.gz': sha256(body) }),
          'validators.csv.gz',
        ),
      )

      expect(lines).toEqual(['a,b', '1,2', '3,"4, 5"'])
    })

    it('reads a plain file, keeping a last line without a newline', async () => {
      const body = Buffer.from('entity,name\nbitmine,BitMine')
      const { client, http } = createClient(body)

      const lines = await collect(
        client.readLines(
          createManifest({ 'entities.csv': sha256(body) }),
          'entities.csv',
        ),
      )

      expect(lines).toEqual(['entity,name', 'bitmine,BitMine'])
      expect(http.fetchRaw).toHaveBeenOnlyCalledWith(
        `${URL}/entities.csv`,
        expect.anything(),
      )
    })

    it('splits characters across chunks', async () => {
      const body = Buffer.from('name\nZürich\n')
      const at = body.indexOf('ü') + 1 // inside the two-byte character
      const { client } = createClient([body.subarray(0, at), body.subarray(at)])

      const lines = await collect(
        client.readLines(
          createManifest({ 'entities.csv': sha256(body) }),
          'entities.csv',
        ),
      )

      expect(lines).toEqual(['name', 'Zürich'])
    })

    it('throws after the last line when the hash does not match', async () => {
      const { client } = createClient(Buffer.from('a\nb\n'))
      const read: string[] = []

      await expect(
        (async () => {
          for await (const line of client.readLines(
            createManifest({ 'entities.csv': sha256(Buffer.from('other')) }),
            'entities.csv',
          )) {
            read.push(line)
          }
        })(),
      ).toBeRejectedWith('Stakalytics file does not match its manifest hash')
      expect(read).toEqual(['a', 'b'])
    })

    for (const end of ['', '\n']) {
      it(`throws a data error on a line too long to be a row${end ? ', ended' : ''}`, async () => {
        const part = Buffer.from('x'.repeat(40_000))
        const chunks = [part, Buffer.concat([part, Buffer.from(end)])]
        const { client } = createClient(chunks)

        await expect(
          collect(
            client.readLines(
              createManifest({ 'entities.csv': sha256(Buffer.concat(chunks)) }),
              'entities.csv',
            ),
          ),
        ).toBeRejectedWith(StakalyticsDataError, 'Stakalytics line too long')
      })
    }

    it('throws on an HTTP error', async () => {
      const http = mockObject<HttpClient>({
        fetchRaw: mockFn().resolvesTo(new Response('', { status: 404 })),
      })
      const client = new StakalyticsClient(http, URL)

      await expect(
        collect(
          client.readLines(
            createManifest({ 'entities.csv': '00' }),
            'entities.csv',
          ),
        ),
      ).toBeRejectedWith('Stakalytics request failed')
    })

    it('throws a data error on a file missing from the manifest', async () => {
      const { client, http } = createClient(Buffer.from(''))

      await expect(
        collect(client.readLines(createManifest({}), 'entities.csv')),
      ).toBeRejectedWith(
        StakalyticsDataError,
        'Stakalytics file not in its manifest',
      )
      expect(http.fetchRaw).not.toHaveBeenCalled()
    })
  })

  describe(StakalyticsClient.prototype.readFile.name, () => {
    it('reads a whole file, across chunks', async () => {
      const body = Buffer.from([80, 65, 82, 49, 0, 255, 80, 65, 82, 49])
      const { client, http } = createClient([
        body.subarray(0, 3),
        body.subarray(3),
      ])

      const file = await client.readFile(
        createManifest({ 'treemap.parquet': sha256(body) }),
        'treemap.parquet',
        10,
      )

      expect(Buffer.from(file)).toEqual(body)
      expect(http.fetchRaw).toHaveBeenOnlyCalledWith(
        `${URL}/treemap.parquet`,
        expect.anything(),
      )
    })

    it('throws when the hash does not match', async () => {
      const { client } = createClient(Buffer.from('new'))

      await expect(
        client.readFile(
          createManifest({ 'treemap.parquet': sha256(Buffer.from('old')) }),
          'treemap.parquet',
          10,
        ),
      ).toBeRejectedWith('Stakalytics file does not match its manifest hash')
    })

    it('throws a data error on a file over the size limit', async () => {
      const body = Buffer.from('x'.repeat(11))
      const { client } = createClient(body)

      await expect(
        client.readFile(
          createManifest({ 'treemap.parquet': sha256(body) }),
          'treemap.parquet',
          10,
        ),
      ).toBeRejectedWith(StakalyticsDataError, 'Stakalytics file too large')
    })

    it('throws a data error on a file missing from the manifest', async () => {
      const { client, http } = createClient(Buffer.from(''))

      await expect(
        client.readFile(createManifest({}), 'treemap.parquet', 10),
      ).toBeRejectedWith(
        StakalyticsDataError,
        'Stakalytics file not in its manifest',
      )
      expect(http.fetchRaw).not.toHaveBeenCalled()
    })
  })
})

function createClient(body: Buffer | Buffer[]) {
  const chunks = Array.isArray(body) ? body : [body]
  const http = mockObject<HttpClient>({
    fetchRaw: mockFn().executes(
      async () =>
        new Response(
          new ReadableStream({
            start(controller) {
              for (const chunk of chunks) controller.enqueue(chunk)
              controller.close()
            },
          }),
        ),
    ),
  })
  return { client: new StakalyticsClient(http, URL), http }
}

function createManifest(hashes: Record<string, string>): StakalyticsManifest {
  return {
    licence: 'CC-BY-4.0',
    through_epoch: 100,
    through_time: '2026-11-28T12:00:23Z',
    measure: 'effective_balance_eth',
    files: Object.entries(hashes).map(([name, sha256]) => ({ name, sha256 })),
  }
}

function sha256(body: Buffer): string {
  return createHash('sha256').update(body).digest('hex')
}

async function collect(lines: AsyncIterable<string>): Promise<string[]> {
  const result: string[] = []
  for await (const line of lines) result.push(line)
  return result
}
