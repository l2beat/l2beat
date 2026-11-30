import { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import type { HttpClient } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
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

  it('reports an answer that came through the public API server', async () => {
    const answer = new Response(JSON.stringify(live('0x01')), { status: 200 })
    Object.defineProperty(answer, 'redirected', { value: true })
    const http = mockObject<HttpClient>({
      fetchRaw: mockFn().resolvesTo(answer),
    })

    const result = await createProbe(http, '0x01').probe()

    expect(result).toEqual(expect.subset({ ok: true, redirected: true }))
  })

  it('fails on an error status', async () => {
    const probe = createProbe(answers(503, 'unavailable'), '0x01')

    const result = await probe.probe()

    expect(result).toEqual(
      expect.subset({
        ok: false,
        status: 503,
        inSync: false,
        error: 'HTTP 503',
      }),
    )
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
function createProbe(http: HttpClient, storedUid: string | undefined) {
  const db = mockObject<Database>({
    cropAttestation: mockObject<Database['cropAttestation']>({
      find: mockFn().resolvesTo(
        storedUid === undefined ? undefined : { uid: storedUid },
      ),
    }),
  })
  return new CropsApiProbe(db, http, 1000, Logger.SILENT)
}
