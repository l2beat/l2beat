import { Logger } from '@l2beat/backend-tools'
import type { HttpClient } from '@l2beat/shared'
import { expect, mockFn, mockObject } from 'earl'
import { ApprovedListProvider } from './ApprovedListProvider'
import {
  chunkedCarFile,
  directoryCar,
  rawCarFile,
  repeatedCarFile,
} from './test/car'

const GATEWAYS = ['https://one.example/ipfs/', 'https://two.example/ipfs/']
const FILE = chunkedCarFile(['[["1",', '"2"]]'])

describe(ApprovedListProvider.name, () => {
  it('returns the file the first gateway serves', async () => {
    const { provider, fetchRaw } = setup(() => new Response(FILE.car))

    const file = await provider.fetch(FILE.cid)

    expect(file.toString('utf8')).toEqual('[["1","2"]]')
    expect(fetchRaw).toHaveBeenCalledTimes(1)
    expect(fetchRaw.calls[0]?.args[0]).toEqual(
      `${GATEWAYS[0]}${FILE.cid}?format=car`,
    )
  })

  it('asks the next gateway when one fails', async () => {
    const { provider, fetchRaw } = setup((url) =>
      url.startsWith(GATEWAYS[0] as string)
        ? new Response('rate limited', { status: 429 })
        : new Response(FILE.car),
    )

    expect((await provider.fetch(FILE.cid)).toString('utf8')).toEqual(
      '[["1","2"]]',
    )
    expect(fetchRaw).toHaveBeenCalledTimes(2)
  })

  it('does not take a file that is not the one the CID names', async () => {
    const other = rawCarFile('[["9"]]')
    const { provider, fetchRaw } = setup((url) =>
      url.startsWith(GATEWAYS[0] as string)
        ? new Response(other.car)
        : new Response(FILE.car),
    )

    expect((await provider.fetch(FILE.cid)).toString('utf8')).toEqual(
      '[["1","2"]]',
    )
    expect(fetchRaw).toHaveBeenCalledTimes(2)
  })

  it('is missing when every gateway answers that it cannot find the file', async () => {
    const { provider, fetchRaw } = setup((url) =>
      url.startsWith(GATEWAYS[0] as string)
        ? new Response('timed out', { status: 504 })
        : new Response('not found', { status: 404 }),
    )

    expect(await provider.fetch(FILE.cid)).toEqual('missing')
    expect(fetchRaw).toHaveBeenCalledTimes(2)
  })

  it('asks a failed gateway again before it gives up', async () => {
    let calls = 0
    const { provider, fetchRaw } = setup((url) => {
      calls++
      if (url.startsWith(GATEWAYS[0] as string)) {
        return new Response('not found', { status: 404 })
      }
      return calls <= 2
        ? new Response('', { status: 503 })
        : new Response(FILE.car)
    })

    expect((await provider.fetch(FILE.cid)).toString('utf8')).toEqual(
      '[["1","2"]]',
    )
    expect(fetchRaw).toHaveBeenCalledTimes(3)
  })

  it('throws when a gateway keeps failing, as the file may be there', async () => {
    const { provider, fetchRaw } = setup((url) => {
      if (url.startsWith(GATEWAYS[0] as string)) {
        return new Response('not found', { status: 404 })
      }
      throw new Error('socket hang up')
    })

    await expect(provider.fetch(FILE.cid)).toBeRejectedWith(
      'IPFS gateways failed',
    )
    // The gateway that answered is not asked again.
    expect(fetchRaw).toHaveBeenCalledTimes(3)
  })

  it('throws when a gateway serves a page instead of the file', async () => {
    const { provider } = setup(() => new Response('<html>'))

    await expect(provider.fetch(FILE.cid)).toBeRejectedWith(
      'IPFS gateways failed',
    )
  })

  it('tells a CID that names no file, without asking another gateway', async () => {
    const directory = directoryCar()
    const { provider, fetchRaw } = setup(() => new Response(directory.car))

    expect(await provider.fetch(directory.cid)).toEqual('not-a-file')
    expect(fetchRaw).toHaveBeenCalledTimes(1)
  })

  it('takes a file over the size limit as missing', async () => {
    // Three links to one chunk: a response under the limit for a file over it.
    const maxFileBytes = 2_000
    const large = repeatedCarFile('', 'x'.repeat(1_000), 3)
    const { provider } = setup(() => new Response(large.car), { maxFileBytes })

    expect(large.car.length < maxFileBytes).toEqual(true)
    expect(await provider.fetch(large.cid)).toEqual('missing')
  })

  it('stops reading a response far over the size limit', async () => {
    let cancelled = 0
    // Never ends: only cancelling it lets the fetch settle.
    const endless = () =>
      new Response(
        new ReadableStream<Uint8Array>({
          start: (controller) => controller.enqueue(new Uint8Array(100)),
          cancel: () => {
            cancelled++
          },
        }),
      )
    const { provider } = setup(endless, { maxFileBytes: 20 })

    expect(await provider.fetch(FILE.cid)).toEqual('missing')
    expect(cancelled).toEqual(2)
  })

  it('does not ask a gateway for what is not a CID', async () => {
    const { provider, fetchRaw } = setup(() => new Response(FILE.car))

    expect(await provider.fetch('../../etc/passwd')).toEqual('missing')
    expect(fetchRaw).not.toHaveBeenCalled()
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
