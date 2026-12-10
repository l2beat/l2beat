import { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { HttpClient } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { createServer } from 'http'
import type { AddressInfo } from 'net'
import { CropsApiProbe } from './CropsApiProbe'

// The probe's fields are what the Kibana alerts threshold on, so each test
// feeds it one answer of the live API and checks the fields an alert reads.
describe(CropsApiProbe.name, () => {
  it('reports a fresh API that serves the stored attestation', async () => {
    const generatedAt = UnixTime.now() - 3600
    const probe = createProbe(answers(200, live('0x01', generatedAt)), '0x01')

    const result = await probe.probe()

    expect(result).toEqual(
      expect.subset({
        ok: true,
        status: 200,
        redirected: false,
        commit: 'abc123',
        projects: 2,
        liveUid: '0x01',
        expectedUid: '0x01',
        inSync: true,
      }),
    )
    // The clock moves between the fixture and the probe
    expect(result.ageSeconds ?? 0).toBeGreaterThanOrEqual(3600)
    expect(result.ageSeconds ?? 0).toBeLessThan(3610)
  })

  it('reports out of sync while the API serves another attestation', async () => {
    const probe = createProbe(answers(200, live('0x01')), '0x02')

    const result = await probe.probe()

    expect(result.ok).toEqual(true)
    expect(result.inSync).toEqual(false)
  })

  it('is in sync when neither the API nor the chain has an attestation', async () => {
    const probe = createProbe(answers(200, live(null)), undefined)

    const result = await probe.probe()

    expect(result).toEqual(
      expect.subset({
        liveUid: null,
        expectedUid: null,
        inSync: true,
      }),
    )
  })

  // The real client against a real server: a mocked response would carry
  // redirect details that the client's own response wrapper drops.
  describe('through the real HTTP client', () => {
    let baseUrl: string
    let close: () => void

    beforeEach(async () => {
      const server = createServer((req, res) => {
        if (req.url === '/published') {
          res.writeHead(307, { location: '/files' }).end()
          return
        }
        if (req.url === '/published-broken') {
          res.writeHead(307, { location: '/broken' }).end()
          return
        }
        if (req.url === '/broken') {
          res.writeHead(200).end('not json')
          return
        }
        res
          .writeHead(200, { 'content-type': 'application/json' })
          .end(JSON.stringify(live('0x01')))
      })
      server.listen(0)
      await new Promise((resolve) => server.once('listening', resolve))
      baseUrl = `http://localhost:${(server.address() as AddressInfo).port}`
      close = () => server.close()
    })

    afterEach(() => close())

    it('reports an answer that came through a redirect', async () => {
      const probe = createProbe(
        new HttpClient(),
        '0x01',
        `${baseUrl}/published`,
      )

      const result = await probe.probe()

      expect(result).toEqual(
        expect.subset({ ok: true, redirected: true, inSync: true }),
      )
    })

    it('keeps the redirect in the report when the files then fail', async () => {
      const url = `${baseUrl}/published-broken`
      const probe = createProbe(new HttpClient(), '0x01', url)

      const result = await probe.probe()

      expect(result).toEqual(expect.subset({ ok: false, redirected: true }))
    })

    it('reports a direct answer as not redirected', async () => {
      const probe = createProbe(new HttpClient(), '0x01', `${baseUrl}/files`)

      const result = await probe.probe()

      expect(result).toEqual(expect.subset({ ok: true, redirected: false }))
    })
  })

  it('still probes the API when the database cannot be read', async () => {
    const db = mockObject<Database>({
      cropAttestation: mockObject<Database['cropAttestation']>({
        find: mockFn().rejectsWith(new Error('connection refused')),
      }),
    })
    const http = answers(200, live('0x01'))
    const probe = new CropsApiProbe(
      db,
      http,
      'https://crops.test',
      1000,
      Logger.SILENT,
    )

    const result = await probe.probe()

    expect(result).toEqual(expect.subset({ ok: true, liveUid: '0x01' }))
    expect(result.expectedUid).toEqual(undefined)
    expect(result.inSync).toEqual(undefined)
  })

  it('fails on an error status', async () => {
    const probe = createProbe(answers(503, 'unavailable'), '0x01')

    const result = await probe.probe()

    expect(result).toEqual(
      expect.subset({
        ok: false,
        status: 503,
        error: 'HTTP 503',
      }),
    )
    // Nothing was served, so there is nothing to compare
    expect(result.inSync).toEqual(undefined)
  })

  it('fails on a body that is not the published shape', async () => {
    const probe = createProbe(answers(200, { projects: [] }), '0x01')

    const result = await probe.probe()

    expect(result.ok).toEqual(false)
    expect(result.status).toEqual(undefined)
  })

  it('fails when the API cannot be reached', async () => {
    const http = mockObject<HttpClient>({
      fetchRaw: mockFn().rejectsWith(new Error('HTTP timeout')),
    })
    const probe = createProbe(http, '0x01')

    const result = await probe.probe()

    expect(result).toEqual(expect.subset({ ok: false, error: 'HTTP timeout' }))
  })
})

function live(uid: string | null, generatedAt = UnixTime.now()) {
  return {
    generatedAt,
    commit: 'abc123',
    projects: [{ id: 'a' }, { id: 'b' }],
    attestations: { current: uid === null ? null : { uid } },
  }
}

function answers(status: number, body: unknown) {
  return mockObject<HttpClient>({
    fetchRaw: mockFn().resolvesTo(
      new Response(JSON.stringify(body), { status }),
    ),
  })
}

/** A probe whose database holds `storedUid` as the chain's attestation. */
function createProbe(
  http: HttpClient,
  storedUid: string | undefined,
  url = 'https://crops.test/projects.json',
) {
  const db = mockObject<Database>({
    cropAttestation: mockObject<Database['cropAttestation']>({
      find: mockFn().resolvesTo(
        storedUid === undefined ? undefined : { uid: storedUid },
      ),
    }),
  })
  return new CropsApiProbe(db, http, url, 1000, Logger.SILENT)
}
