import { Logger } from '@l2beat/backend-tools'
import type { HttpClient } from '@l2beat/shared'
import { expect, mockFn, mockObject } from 'earl'
import { ApprovedListProvider, isCid } from './ApprovedListProvider'

const CID = 'bafybeidkqnpvabt3thxspjlheeh65dd53lub235mo4mkoqstwxec5kqqpm'
const GATEWAYS = ['https://one.example/ipfs/', 'https://two.example/ipfs/']

describe(ApprovedListProvider.name, () => {
  it('returns what the first gateway serves once it is accepted', async () => {
    const { provider, fetchRaw } = setup(() => json([['1', '2']]))

    const result = await provider.fetch(CID, acceptAll)

    expect(result).toEqual({ status: 'verified', value: [['1', '2']] })
    expect(fetchRaw).toHaveBeenCalledTimes(1)
    expect(fetchRaw.calls[0]?.args[0]).toEqual(`${GATEWAYS[0]}${CID}`)
  })

  it('asks the next gateway when one fails', async () => {
    const { provider, fetchRaw } = setup((url) =>
      url.startsWith(GATEWAYS[0] as string)
        ? new Response('rate limited', { status: 429 })
        : json({ ok: true }),
    )

    expect(await provider.fetch(CID, acceptAll)).toEqual({
      status: 'verified',
      value: { ok: true },
    })
    expect(fetchRaw).toHaveBeenCalledTimes(2)
  })

  it('asks the next gateway when one serves a file that is not accepted', async () => {
    const { provider } = setup((url) =>
      json(url.startsWith(GATEWAYS[0] as string) ? 'tampered' : 'posted'),
    )

    expect(
      await provider.fetch(CID, async (file) =>
        file === 'posted' ? file : undefined,
      ),
    ).toEqual({ status: 'verified', value: 'posted' })
  })

  it('is a mismatch when every gateway serves a file that is not accepted', async () => {
    const { provider, fetchRaw } = setup(() => json('other'))

    expect(await provider.fetch(CID, rejectAll)).toEqual({ status: 'mismatch' })
    // No second round: the gateways would serve the same file again.
    expect(fetchRaw).toHaveBeenCalledTimes(2)
  })

  it('retries the gateways that failed before it settles on a mismatch', async () => {
    let calls = 0
    const { provider, fetchRaw } = setup((url) => {
      calls++
      if (url.startsWith(GATEWAYS[0] as string)) return json('tampered')
      return calls <= 2 ? new Response('', { status: 503 }) : json('posted')
    })

    expect(
      await provider.fetch(CID, async (file) =>
        file === 'posted' ? file : undefined,
      ),
    ).toEqual({ status: 'verified', value: 'posted' })
    expect(fetchRaw).toHaveBeenCalledTimes(3)
  })

  it('is unavailable when no gateway serves the file in any round', async () => {
    const { provider, fetchRaw } = setup(() => {
      throw new Error('socket hang up')
    })

    expect(await provider.fetch(CID, acceptAll)).toEqual({
      status: 'unavailable',
    })
    expect(fetchRaw).toHaveBeenCalledTimes(4)
  })

  it('serves a file that is not JSON as one nobody accepts', async () => {
    const { provider } = setup(() => new Response('<html>'))
    const accept = mockFn(async (file: unknown) => file)

    expect(await provider.fetch(CID, accept)).toEqual({ status: 'mismatch' })
    expect(accept).toHaveBeenCalledWith(undefined)
  })

  it('stops reading a file that is too large', async () => {
    const { provider } = setup(() => json('x'.repeat(100)), {
      maxFileBytes: 50,
    })

    expect(await provider.fetch(CID, acceptAll)).toEqual({ status: 'mismatch' })
  })

  it('does not ask a gateway for what is not a CID', async () => {
    const { provider, fetchRaw } = setup(() => json('file'))

    expect(await provider.fetch('../../etc/passwd', acceptAll)).toEqual({
      status: 'unavailable',
    })
    expect(fetchRaw).not.toHaveBeenCalled()
  })
})

describe(isCid.name, () => {
  it('takes both CID versions', () => {
    expect(isCid(CID)).toEqual(true)
    expect(isCid('QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG')).toEqual(
      true,
    )
  })

  it('takes nothing that could change the URL', () => {
    expect(isCid('')).toEqual(false)
    expect(isCid(`${CID}/../x`)).toEqual(false)
    expect(isCid(`${CID}?x=1`)).toEqual(false)
    expect(isCid(`${CID}\u0000`)).toEqual(false)
    expect(isCid('a'.repeat(200))).toEqual(false)
  })
})

function setup(
  respond: (url: string) => Response,
  options: { maxFileBytes?: number } = {},
) {
  const fetchRaw = mockFn(async (url: string) => respond(url))
  const provider = new ApprovedListProvider(
    mockObject<HttpClient>({ fetchRaw }),
    Logger.SILENT,
    { gateways: GATEWAYS, roundDelaysMs: [0, 1], ...options },
  )
  return { provider, fetchRaw }
}

function json(value: unknown): Response {
  return new Response(JSON.stringify(value))
}

async function acceptAll(file: unknown) {
  return file
}

async function rejectAll() {
  return undefined
}
