import type {
  ConfigReader,
  ContractSource,
  DiscoveryOutput,
  EntryParameters,
} from '@l2beat/discovery'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import type { FlatSourceClient } from './diffovery/FlatSourceClient'
import { fillSourceCache } from './fillSourceCache'

const A = ChainSpecificAddress(`eth:0x${'1'.repeat(40)}`)
const B = ChainSpecificAddress(`eth:0x${'2'.repeat(40)}`)
const OTHER_CHAIN = ChainSpecificAddress(`oeth:0x${'3'.repeat(40)}`)

// The fill talks to explorers on its own for hours, so these pin the limits on
// what it may ask. Each runs it without a pause against a client whose cache
// is a set and whose explorer is a function.
describe(fillSourceCache.name, () => {
  it('fetches only what is missing, each source once', async () => {
    const client = mockClient({ cached: [A] })

    // Two projects share B, like projects that use one module.
    const stats = await fill(client, [[A, B], [B]])

    expect(client.fetched).toEqual([B])
    expect(stats).toEqual({ fetched: 1, unverified: 0, failed: 0 })
  })

  // Discovery marks the whole proxy when only its implementation is unverified.
  it('skips an unverified contract but not an unverified proxy', async () => {
    const client = mockClient({})
    const proxy = { ...contract(B), values: { $implementation: OTHER_CHAIN } }

    await fillSourceCache(
      mockConfigReader([
        [
          { ...contract(A), unverified: true },
          { ...proxy, unverified: true },
        ],
      ]),
      client,
      new AbortController().signal,
      0,
    )

    expect(client.fetched).toEqual([B, OTHER_CHAIN])
  })

  it('asks once for a source that turns out unverified', async () => {
    const client = mockClient({ isVerified: false })

    const stats = await fill(client, [[A], [A]])

    expect(client.fetched).toEqual([A])
    expect(stats.unverified).toEqual(1)
  })

  it('gives up on a chain after three failures in a row, not on others', async () => {
    const client = mockClient({ failsFor: (a) => a !== OTHER_CHAIN })
    const many = addresses(10)

    const stats = await fill(client, [[...many, OTHER_CHAIN]])

    expect(client.fetched).toEqual([...many.slice(0, 3), OTHER_CHAIN])
    expect(stats).toEqual({ fetched: 1, unverified: 0, failed: 3 })
  })

  it('gives up when the cache does not keep what it fetched', async () => {
    const client = mockClient({ keepsSources: false })

    const stats = await fill(client, [addresses(10)])

    expect(client.fetched.length).toEqual(3)
    expect(stats.failed).toEqual(3)
  })

  it('waits while a visitor is being served', async () => {
    let checksWhileBusy = 0
    const client = mockClient({
      isServingVisitors: () => ++checksWhileBusy < 5,
      onFetch: () => expect(checksWhileBusy).toEqual(5),
    })

    await fill(client, [[A]])

    expect(client.fetched).toEqual([A])
  })

  it('stops on shutdown', async () => {
    const shutdown = new AbortController()
    const client = mockClient({ onFetch: () => shutdown.abort() })

    await fill(client, [[A, B], [OTHER_CHAIN]], shutdown.signal)

    expect(client.fetched).toEqual([A])
  })
})

function fill(
  client: FlatSourceClient,
  projects: ChainSpecificAddress[][],
  signal = new AbortController().signal,
) {
  const configReader = mockConfigReader(projects.map((p) => p.map(contract)))
  return fillSourceCache(configReader, client, signal, 0)
}

function addresses(count: number): ChainSpecificAddress[] {
  return Array.from({ length: count }, (_, i) =>
    ChainSpecificAddress(`eth:0x${i.toString(16).padStart(40, 'a')}`),
  )
}

function contract(address: ChainSpecificAddress): EntryParameters {
  return { type: 'Contract', address }
}

function mockConfigReader(projects: EntryParameters[][]): ConfigReader {
  return mockObject<ConfigReader>({
    readAllDiscoveredProjects: () => projects.map((_, i) => String(i)),
    readDiscovery: (project: string) =>
      ({ entries: projects[Number(project)] }) as DiscoveryOutput,
  })
}

function mockClient(options: {
  cached?: ChainSpecificAddress[]
  isVerified?: boolean
  keepsSources?: boolean
  failsFor?: (address: ChainSpecificAddress) => boolean
  isServingVisitors?: () => boolean
  onFetch?: () => void
}): FlatSourceClient & { fetched: ChainSpecificAddress[] } {
  const { isVerified = true, keepsSources = true } = options
  const cached = new Set(options.cached)
  const fetched: ChainSpecificAddress[] = []
  const client = mockObject<FlatSourceClient>({
    findUncachedSources: async (addresses: ChainSpecificAddress[]) =>
      addresses.filter((a) => !cached.has(a)),
    fetchSource: async (address: ChainSpecificAddress) => {
      options.onFetch?.()
      fetched.push(address)
      if (options.failsFor?.(address)) {
        throw new Error('Explorer down')
      }
      if (isVerified && keepsSources) {
        cached.add(address)
      }
      return { isVerified } as ContractSource
    },
  })
  Object.defineProperty(client, 'isServingVisitors', {
    get: options.isServingVisitors ?? (() => false),
  })
  return Object.assign(client, { fetched })
}
